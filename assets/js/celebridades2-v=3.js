let primeiraCelebridade = null; 
// { nome: "Chefs de cozinha", instagram: "", imagem: "https://redsilverpanelas.com/assets/img/chefs.jpg?v=3", videoId: "OpHVdORAKNw" },

const celebridades = [
    { nome: "Gracyanne Barbosa", instagram: "graoficial", imagem: "https://redsilverpanelas.com/assets/img/gracyanne.jpg?v=2", videoId: "irTa15Xcaa0" },
    { nome: "Programas de TV", instagram: "", imagem: "https://redsilverpanelas.com/assets/img/tv.jpg?v=3", videoId: "yquLu-lKZBE" },
    { nome: "Viviane Araujo", instagram: "araujovivianne", imagem: "https://redsilverpanelas.com/assets/img/vivi.jpg?v=1", videoId: "BSUjNeHBLeY" },
    { nome: "Juju Salimeni", instagram: "jujusalimeni", imagem: "https://redsilverpanelas.com/assets/img/jujured.jpg?v=1", videoId: "mAaya5fR36I" },
    { nome: "Sheila Mello", instagram: "sheilamello", imagem: "https://redsilverpanelas.com/assets/img/sheila.jpg?v=3", videoId: "cNRwnCfmGqo" },
    { nome: "Carol Borba", instagram: "carolborba1", imagem: "https://redsilverpanelas.com/assets/img/carol.jpg?v=2", videoId: "ng3kb5dgJe8" },
    { nome: "Vivi Winkler", instagram: "viviwinkler", imagem: "https://redsilverpanelas.com/assets/img/viviwink.jpg?v=1", videoId: "7PASAwGVf2o" },
    { nome: "Ary Steinkopf", instagram: "aryoficial", imagem: "https://redsilverpanelas.com/assets/img/ary.jpg?v=1", videoId: "m0WyL8MO7Gg" },
    { nome: "Juliane Coura", instagram: "juliane.coura", imagem: "https://redsilverpanelas.com/assets/img/juliane.jpg?v=1", videoId: "vurWMsUXWDs" }
];

function adicionarCelebridadeNoInicio(nome, instagram, imagem, videoId) {
    const novaCelebridade = {
        nome: nome,
        instagram: instagram,
        imagem: imagem,
        videoId: videoId
    };

    const indexExistente = celebridades.findIndex(celeb => celeb.nome === novaCelebridade.nome || celeb.videoId === novaCelebridade.videoId);

    if (indexExistente !== -1) {
        celebridades.splice(indexExistente, 1);
    }

    if (!primeiraCelebridade) {
        primeiraCelebridade = novaCelebridade;
    }

    celebridades.unshift(novaCelebridade);

    $("#celebridades").empty();

    adicionarCelebridade(primeiraCelebridade.nome, primeiraCelebridade.instagram, primeiraCelebridade.imagem, primeiraCelebridade.videoId);

    for (let i = 0; i < celebridades.length; i++) {
        if (celebridades[i] !== primeiraCelebridade) {
            adicionarCelebridade(celebridades[i].nome, celebridades[i].instagram, celebridades[i].imagem, celebridades[i].videoId);
        }
    }
}

function adicionarCelebridade(nome, instagram, imagem, videoId) {
    const celebDiv = document.createElement("div");
    const aTag = document.createElement("a");
    aTag.className = "feature-modal-btn";
    aTag.setAttribute("data-open", "meuVideo");
    aTag.setAttribute("data-ytvideoid", videoId);
    
    aTag.innerHTML = `
        <i class="icon-play js-video-overlay-trigger"></i>
        <img class="block" src="${imagem}" />
        <span><b>${nome}</b>${instagram ? `@${instagram}` : "<br>"}</span>
    `;
    
    celebDiv.appendChild(aTag);
    $("#celebridades").append(celebDiv);

    // Adicionar event listener ao novo botão
    aTag.addEventListener("click", function() {
        adicionarYoutube(videoId);
    });
}


celebridades.forEach(celeb => {
	if (!primeiraCelebridade || celeb !== primeiraCelebridade) {
        adicionarCelebridade(celeb.nome, celeb.instagram, celeb.imagem, celeb.videoId);
    }
});