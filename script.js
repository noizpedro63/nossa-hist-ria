const elementos = document.querySelectorAll(".momento, .especial");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("mostrar");

        }

    });

}, {
    threshold: 0.2
});

elementos.forEach((elemento) => {

    observador.observe(elemento);

});

// BARRA DE PROGRESSO

window.addEventListener("scroll", () => {

    const alturaPagina =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const posicaoAtual =
        document.documentElement.scrollTop;

    const progresso =
        (posicaoAtual / alturaPagina) * 100;

    document.getElementById("barra-progresso")
        .style.width = progresso + "%";
});

const inicio =
    new Date("2025-11-17T12:49:00");

    