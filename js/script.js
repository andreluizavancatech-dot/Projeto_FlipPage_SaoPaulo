let localizacaoAtual = 1;
const numPapeis = 5; // Aumentado para 5 folhas
const maxLocalizacao = numPapeis + 1;

// Seleciona todos os papéis
const papeis = [];
for (let i = 1; i <= numPapeis; i++) {
    papeis.push(document.querySelector(`#p${i}`));
}

const btnPrev = document.querySelector("#prev-btn");
const btnNext = document.querySelector("#next-btn");

function atualizarBotoesNavegacao() {
    document.querySelectorAll('.nav button').forEach(btn => btn.classList.remove('active'));
    
    // Mapeamento de botões do menu para as páginas abertas
    if (localizacaoAtual === 2) document.querySelector("#btn-nav-1").classList.add('active');
    if (localizacaoAtual === 3) document.querySelector("#btn-nav-2").classList.add('active');
    if (localizacaoAtual === 4) document.querySelector("#btn-nav-3").classList.add('active');
    if (localizacaoAtual === 5) document.querySelector("#btn-nav-4").classList.add('active');

    btnPrev.disabled = (localizacaoAtual === 1);
    btnNext.disabled = (localizacaoAtual === maxLocalizacao);
}

function avancarPagina() {
    if (localizacaoAtual < maxLocalizacao) {
        const papelParaVirar = papeis[localizacaoAtual - 1];
        papelParaVirar.classList.add("flipped");
        papelParaVirar.style.zIndex = localizacaoAtual;
        
        localizacaoAtual++;
        atualizarBotoesNavegacao();
    }
}

function voltarPagina() {
    if (localizacaoAtual > 1) {
        localizacaoAtual--;
        const papelParaDesvirar = papeis[localizacaoAtual - 1];
        papelParaDesvirar.classList.remove("flipped");
        
        // Ajusta o z-index para que a página que volta fique por cima
        papelParaDesvirar.style.zIndex = numPapeis - localizacaoAtual + 1;
        
        atualizarBotoesNavegacao();
    }
}

// Navegação direta pelos botões do Header
function irParaFolha(passo) {
    // Para simplificar: desvira tudo e vira até o passo desejado
    localizacaoAtual = 1;
    papeis.forEach((p, index) => {
        p.classList.remove("flipped");
        p.style.zIndex = numPapeis - index;
    });

    // Vira as páginas necessárias para chegar no conteúdo
    // Passo 1 (História) = Localização 2 (Virou a capa)
    // Passo 4 (Sobre) = Localização 5 (Virou Capa, Hist, Pontos, Somos)
    for (let i = 0; i < passo; i++) {
        avancarPagina();
    }
}