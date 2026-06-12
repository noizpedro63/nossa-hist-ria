function criarCoracao() {

    const coracao =
        document.createElement("div");

    coracao.innerHTML = "❤️";

    coracao.classList.add("coracao");

    coracao.style.left =
        Math.random() * 100 + "%";

    document
        .getElementById("coracoes")
        .appendChild(coracao);

    setTimeout(() => {

        coracao.remove();

    }, 4000);
}

const quebraCabeca =
    document.getElementById("quebraCabeca");

const fotoFinal =
    document.getElementById("fotoFinal");

const mensagemFinal =
    document.getElementById("mensagemFinal");

const parabens =
    document.getElementById("parabens");

const musicaFinal =
    document.getElementById("musicaFinal");

let pecaSelecionada = null;

let pecas = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg"
];

const ordemCorreta = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg"
];

// embaralha
pecas.sort(() => Math.random() - 0.5);

function criarQuebraCabeca() {

    quebraCabeca.innerHTML = "";

    pecas.forEach((peca, indice) => {

        const img =
            document.createElement("img");

        img.src =
            `assets/quebracabeca/${peca}`;

        img.classList.add("peca");

        img.dataset.index = indice;

        img.addEventListener("click", () => {

            if (pecaSelecionada === null) {

                pecaSelecionada = indice;

                img.classList.add("selecionada");

            } else {

                trocarPecas(
                    pecaSelecionada,
                    indice
                );

                pecaSelecionada = null;

                criarQuebraCabeca();

                verificarVitoria();
            }

        });

        quebraCabeca.appendChild(img);
    });
}

function trocarPecas(i, j) {

    let temp = pecas[i];

    pecas[i] = pecas[j];

    pecas[j] = temp;
}

function verificarVitoria() {

    let venceu = true;

    for (let i = 0; i < pecas.length; i++) {

        if (pecas[i] !== ordemCorreta[i]) {

            venceu = false;
            break;
        }
    }

    if (venceu) {

        setInterval(criarCoracao, 300);

        quebraCabeca.classList.add("sumir");

        setTimeout(() => {

            document.getElementById("tituloPuzzle")
            .style.display = "none";

            quebraCabeca.style.display = "none";

            fotoFinal.style.display = "block";

            fotoFinal.classList.add("aparecer");

            mensagemFinal.style.display = "block";

            parabens.style.display = "block";

            musicaFinal.volume = 0.5;

musicaFinal.play()
.catch(erro => {

    console.log(erro);

});

        }, 1000);
    }
}

criarQuebraCabeca();