// Botão de acessibilidade
const botaoAcessibilidade = document.getElementById('botao-acessibilidade');
const opcoesAcessibilidade = document.getElementById('opcoes-acessibilidade');

botaoAcessibilidade.addEventListener('click', () => {
    opcoesAcessibilidade.classList.toggle('apresenta-lista');
});

// Aumentar e diminuir fonte
const aumentarFonte = document.getElementById('aumentar-fonte');
const diminuirFonte = document.getElementById('diminuir-fonte');

let tamanhoFonte = 100;

aumentarFonte.addEventListener('click', () => {
    if (tamanhoFonte < 150) {
        tamanhoFonte += 10;
        document.body.style.fontSize = `${tamanhoFonte}%`;
    }
});

diminuirFonte.addEventListener('click', () => {
    if (tamanhoFonte > 80) {
        tamanhoFonte -= 10;
        document.body.style.fontSize = `${tamanhoFonte}%`;
    }
});

// Alternar entre modo claro e escuro (contraste)
const alternaContraste = document.getElementById('alterna-contraste');
let modoContrasteAtivo = false;

alternaContraste.addEventListener('click', () => {
    modoContrasteAtivo = !modoContrasteAtivo;
    document.body.classList.toggle('alto-contraste'); // Adiciona ou remove a classe de alto contraste

    // Alterando ícone para indicar o estado (escuro ou claro)
    const icon = document.querySelector("#alterna-contraste i");
    if (modoContrasteAtivo) {
        icon.classList.remove('bi-sun');
        icon.classList.add('bi-moon');
    } else {
        icon.classList.remove('bi-moon');
        icon.classList.add('bi-sun');
    }
});

// ScrollReveal (animações ao rolar a página)
ScrollReveal().reveal('#inicio', {
    delay: 300,
    distance: '50px',
    origin: 'bottom',
    duration: 1000,
    reset: true
});

ScrollReveal().reveal('#biografia', {
    delay: 500,
    distance: '60px',
    origin: 'left',
    duration: 1000,
    reset: true
});

ScrollReveal().reveal('#galeria img', {
    delay: 200,
    interval: 200,
    distance: '20px',
    origin: 'bottom',
    duration: 800,
    reset: true
});

ScrollReveal().reveal('#contato', {
    delay: 400,
    distance: '40px',
    origin: 'top',
    duration: 1000,
    reset: true
});
