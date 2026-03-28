# Fluxo de Pagamento PIX e QR Code: RedSilver

## 1. Introdução ao Sistema de Pagamento
- O sistema foi desenvolvido para oferecer uma experiência de compra rápida e segura.
- Foco total na conversão através do método de pagamento mais popular do Brasil: o PIX.
- Integração direta com a API Freepay para geração instantânea de cobranças.
- Interface otimizada para dispositivos móveis e desktop.

## 2. Etapa 1: Seleção do Produto na Landing Page
- O usuário navega pela página principal e escolhe um dos kits promocionais.
- Ao clicar no botão de compra, o sistema captura dinamicamente o nome, preço e imagem do kit.
- Redirecionamento automático para a página de checkout personalizada.
- Preservação da identidade visual da marca durante toda a transição.

## 3. Etapa 2: Checkout Inteligente e Dados do Cliente
- Formulário simplificado solicitando apenas dados essenciais: Nome, CPF, E-mail e Telefone.
- Preenchimento automático de endereço através da busca por CEP (ViaCEP).
- Validação em tempo real dos campos para evitar erros no processamento.
- Resumo do pedido visível com a foto do produto selecionado para reforçar a confiança.

## 4. Etapa 3: Geração Dinâmica do PIX via API
- Ao finalizar o pedido, os dados são enviados para a API `/api/create-pix`.
- A API processa a requisição e gera uma transação única na Freepay Brasil.
- Retorno imediato do código "Copia e Cola" e dos dados para o QR Code.
- Segurança garantida através de chaves de autenticação protegidas no servidor.

## 5. Etapa 4: Pagamento via QR Code e Código Copia e Cola
- Exibição visual do QR Code gerado dinamicamente na tela de sucesso.
- Opção de "Copiar Código PIX" com um clique para facilitar o pagamento no app do banco.
- Instruções claras para o usuário concluir a transação.
- Timer de escassez mantido para incentivar a finalização imediata do pagamento.

## 6. Conclusão e Benefícios do Fluxo
- Redução drástica no abandono de carrinho devido à simplicidade do processo.
- Aprovação imediata do pagamento, agilizando a logística de entrega.
- Experiência do usuário (UX) fluida e profissional.
- Sistema escalável e pronto para alto volume de vendas.
