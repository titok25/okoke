/**
 * /api/create-pix
 * Corrigido para normalização rigorosa de CPF, Telefone e Valor (centavos).
 */
module.exports = async function (req, res) {
  try {
    if (req.method === 'GET') return res.status(200).json({ ok: true });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const body = req.body || {};
    
    // Função para converter valor para centavos (inteiro)
    const toCents = (v) => {
      if (v == null) return 0;
      const num = typeof v === 'string' ? parseFloat(v.replace(',', '.')) : v;
      return Math.round(num * 100);
    };

    const publicKey = process.env.FREEPAY_PUBLIC_KEY;
    const secretKey = process.env.FREEPAY_SECRET_KEY;
    
    if (!publicKey || !secretKey) {
      return res.status(500).json({ error: 'freepay_keys_missing' });
    }

    const auth = Buffer.from(`${publicKey}:${secretKey}`).toString('base64');
    
    // Construção do payload para a Freepay
    const fpPayload = {
      payment_method: 'pix',
      amount: toCents(body.amount)
    };

    if (process.env.FREEPAY_POSTBACK_URL) {
      fpPayload.postback_url = process.env.FREEPAY_POSTBACK_URL;
    }

    // Normalização do Cliente
    if (body.customer) {
      const docDigits = String(body.customer.document || '').replace(/\D/g, '');
      const phoneDigits = String(body.customer.phone || '').replace(/\D/g, '');
      
      fpPayload.customer = {
        name: body.customer.name,
        email: body.customer.email,
        phone: phoneDigits,
        document: {
          type: docDigits.length === 11 ? 'cpf' : 'cnpj',
          number: docDigits
        },
        address: body.customer.address
      };
    }

    // Normalização de Itens
    if (Array.isArray(body.items) && body.items.length) {
      fpPayload.items = body.items.map(it => ({
        name: it.name || 'Produto RedSilver',
        quantity: parseInt(it.quantity) || 1,
        unit_price: toCents(it.unit_price)
      }));
      
      // Recalcular o total baseado nos itens para evitar divergências
      fpPayload.amount = fpPayload.items.reduce((s, it) => s + (it.unit_price * it.quantity), 0);
    }

    // Validação final do valor
    if (!fpPayload.amount || fpPayload.amount <= 0) {
      return res.status(400).json({ error: 'invalid_amount', sent: body.amount });
    }

    // Chamada para a API da Freepay
    const resp = await fetch('https://api.freepaybrasil.com/v1/payment-transaction/create', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(fpPayload)
    });

    const json = await resp.json();

    // Se a Freepay retornar erro, repassamos o detalhe para o frontend
    if (resp.status >= 400) {
      console.error('Freepay Error:', JSON.stringify(json));
      return res.status(resp.status).json({ 
        error: 'freepay_error', 
        details: json.errors || json.message || json 
      });
    }

    // Normalização da resposta de sucesso para o frontend
    if (json && json.data) {
      const d = json.data;
      const pixObj = d.pix || d.payment || d.data || {};
      d.pixCode = d.pixCode || pixObj.qr_code || pixObj.qrcode || pixObj.code || pixObj.payload || null;
    }

    return res.status(200).json(json);
  } catch (err) {
    console.error('API Error:', err);
    return res.status(500).json({ error: 'internal_error', message: err.message });
  }
};
