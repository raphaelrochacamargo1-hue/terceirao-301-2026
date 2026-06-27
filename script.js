// ==========================
// SCROLL SUAVE
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        const destino = document.querySelector(this.getAttribute("href"));

        if(destino){
            e.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ==========================
// CONTAGEM REGRESSIVA
// ==========================

const dataFormatura = new Date("December 18, 2026 19:00:00").getTime();

function atualizarContador(){
    const diasEl = document.getElementById("dias");
    const horasEl = document.getElementById("horas");
    const minutosEl = document.getElementById("minutos");
    const segundosEl = document.getElementById("segundos");

    if(!diasEl || !horasEl || !minutosEl || !segundosEl) return;

    const agora = new Date().getTime();
    const diferenca = dataFormatura - agora;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

    diasEl.textContent = dias;
    horasEl.textContent = horas;
    minutosEl.textContent = minutos;
    segundosEl.textContent = segundos;
}

setInterval(atualizarContador, 1000);
atualizarContador();


// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if(loader){
        setTimeout(() => {
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 800);

        }, 1500);
    }
});


// ==========================
// ANIMAÇÕES AO ROLAR
// ==========================

const elementos = document.querySelectorAll("section, .card, .galeria-home img, .evento, .aluno-card");

elementos.forEach(el => {
    el.classList.add("reveal");
});

function mostrarAoRolar(){
    elementos.forEach(el => {
        const posicao = el.getBoundingClientRect().top;
        const alturaTela = window.innerHeight - 100;

        if(posicao < alturaTela){
            el.classList.add("ativo");
        }
    });
}

window.addEventListener("scroll", mostrarAoRolar);
mostrarAoRolar();


// ==========================
// LIGHTBOX
// ==========================

const fotos = document.querySelectorAll(".galeria-home img");
const lightbox = document.getElementById("lightbox");
const imagem = document.getElementById("imagem-ampliada");
const fechar = document.getElementById("fechar");

if(fotos.length > 0 && lightbox && imagem && fechar){
    fotos.forEach(foto => {
        foto.addEventListener("click", () => {
            lightbox.style.display = "flex";
            imagem.src = foto.src;
        });
    });

    fechar.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
        if(e.target === lightbox){
            lightbox.style.display = "none";
        }
    });
}


// ==========================
// PESQUISA DE ALUNOS
// ==========================

const buscarAluno = document.getElementById("buscarAluno");
const cardsAlunos = document.querySelectorAll(".aluno-card");

if(buscarAluno && cardsAlunos.length > 0){
    buscarAluno.addEventListener("input", () => {
        const texto = buscarAluno.value.toLowerCase();

        cardsAlunos.forEach(card => {
            const nome = card.querySelector("h2").innerText.toLowerCase();

            if(nome.includes(texto)){
                card.style.display = "block";
            }else{
                card.style.display = "none";
            }
        });
    });
}


// ==========================
// CURSOR
// ==========================

const cursor = document.querySelector(".cursor");

if(cursor){
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });
}


// ==========================
// BOTÃO VOLTAR AO TOPO
// ==========================

const voltarTopo = document.getElementById("voltarTopo");

if(voltarTopo){
    window.addEventListener("scroll", () => {
        if(window.scrollY > 500){
            voltarTopo.style.display = "block";
        }else{
            voltarTopo.style.display = "none";
        }
    });

    voltarTopo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
