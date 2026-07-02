// --- 1. DIGITADOR  ---
const funcoesRoles = [
    "Analista de Sistemas", 
    "Desenvolvedor de Software", 
    "Analista de Segurança da Informação"
];
let indiceFuncao = 0;
let indiceCaractere = 0;
let estaApagando = false;
const elementoMaquinaEscrever = document.getElementById("maquinaEscrever");

function efeitoDigitacao() {
    const funcaoAtual = funcoesRoles[indiceFuncao];
    
    if (estaApagando) {
        elementoMaquinaEscrever.textContent = funcaoAtual.substring(0, indiceCaractere - 1);
        indiceCaractere--;
    } else {
        elementoMaquinaEscrever.textContent = funcaoAtual.substring(0, indiceCaractere + 1);
        indiceCaractere++;
    }

    let velocidadeDigitacao = estaApagando ? 50 : 120;

    if (!estaApagando && indiceCaractere === funcaoAtual.length) {
        velocidadeDigitacao = 2000;
        estaApagando = true;
    } else if (estaApagando && indiceCaractere === 0) {
        estaApagando = false;
        indiceFuncao = (indiceFuncao + 1) % funcoesRoles.length;
        velocidadeDigitacao = 400;
    }

    setTimeout(efeitoDigitacao, velocidadeDigitacao);
}

// --- 2. CONTROLE DA NAVEGAÇÃO ---
const sequenciaSecoes = ["inicio", "sobre", "educacao", "portfolio", "contato"];

function atualizarNavegacaoAtiva(idAtivo) {
    // Sincronização dos links da barra superior (Desktop)
    document.querySelectorAll(".item-navegacao").forEach(link => {
        link.classList.remove("ativo");
        if (link.getAttribute("href") === `#${idAtivo}`) {
            link.classList.add("ativo");
        }
    });

    // Sincronização dos ícones da navegação lateral
    document.querySelectorAll(".ponto-lateral").forEach(ponto => {
        ponto.classList.remove("ativo");
        if (ponto.getAttribute("data-secao") === idAtivo) {
            ponto.classList.add("ativo");
        }
    });
}

const opcoesObservador = {
    root: null,
    threshold: 0.5
};

const observadorSecoes = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            atualizarNavegacaoAtiva(entrada.target.id);
        }
    });
}, opcoesObservador);

// --- 3. INICIALIZADOR PRINCIPAL ---
document.addEventListener("DOMContentLoaded", () => {
    // Dispara o loop da máquina de escrever
    if (elementoMaquinaEscrever) efeitoDigitacao();
    sequenciaSecoes.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) observadorSecoes.observe(elemento);
    });

    // --- 3.1 GERENCIADOR DO MENU MOBILE ---
    const gatilhoMenuMobile = document.getElementById("gatilhoMenuMobile");
    const fecharMenuMobile = document.getElementById("fecharMenuMobile");
    const gavetaMenuMobile = document.getElementById("gavetaMenuMobile");
    const linksMobile = document.querySelectorAll(".item-mobile");

    if (gatilhoMenuMobile && gavetaMenuMobile) {
        gatilhoMenuMobile.addEventListener("click", () => {
            gavetaMenuMobile.classList.add("aberto");
        });
    }

    if (fecharMenuMobile && gavetaMenuMobile) {
        fecharMenuMobile.addEventListener("click", () => {
            gavetaMenuMobile.classList.remove("aberto");
        });
    }

    linksMobile.forEach(link => {
        link.addEventListener("click", () => {
            if (gavetaMenuMobile) gavetaMenuMobile.classList.remove("aberto");
        });
    });

    // --- 3.2. BOTÃO DE TEMA ---
    const botaoTema = document.getElementById("botaoAlternarTema");
    const botaoTemaMobile = document.getElementById("botaoAlternarTemaMobile");
    
    function alternarTemaGlobal() {
        document.body.classList.toggle("tema-escuro");
        const ehEscuro = document.body.classList.contains("tema-escuro");
        
        localStorage.setItem("tema", ehEscuro ? "escuro" : "claro");
        
        const textosModo = document.querySelectorAll(".texto-modo");
        textosModo.forEach(txt => {
            txt.textContent = ehEscuro ? "Tema Claro" : "Tema Escuro";
        });
    }

    if (localStorage.getItem("tema") === "escuro") {
        document.body.classList.add("tema-escuro");
        const textosModo = document.querySelectorAll(".texto-modo");
        textosModo.forEach(txt => txt.textContent = "Tema Claro");
    }

    if (botaoTema) botaoTema.addEventListener("click", alternarTemaGlobal);
    if (botaoTemaMobile) botaoTemaMobile.addEventListener("click", alternarTemaGlobal);

    // --- 3.3. PASTA DE HOBBIES ---
    const gabinete = document.getElementById("gabinetePastasHobbies");
    const gatilhoAbrirPasta = document.getElementById("gatilhoAbrirPasta");
    const gatilhoFecharPasta = document.getElementById("gatilhoFecharPasta");
    const rotulosAbas = document.querySelectorAll(".rotulo-aba-pasta");
    const paginasDocumento = document.querySelectorAll(".pagina-documento");

    if (gatilhoAbrirPasta && gabinete) {
        gatilhoAbrirPasta.addEventListener("click", () => {
            gabinete.classList.add("gaveta-aberta");
        });
    }

    if (gatilhoFecharPasta && gabinete) {
        gatilhoFecharPasta.addEventListener("click", (evento) => {
            evento.stopPropagation();
            gabinete.classList.remove("gaveta-aberta");
        });
    }

    rotulosAbas.forEach(aba => {
        aba.addEventListener("click", () => {
            const identificadorHobby = aba.getAttribute("data-aba-hobby");
            rotulosAbas.forEach(t => {
                t.classList.remove("ativo");
                t.setAttribute("aria-selected", "false");
            });

            paginasDocumento.forEach(pag => pag.classList.remove("ativo"));

            aba.classList.add("ativo");
            aba.setAttribute("aria-selected", "true");

            const elementoFolhaDestino = document.getElementById(`folha-${identificadorHobby}`);
            if (elementoFolhaDestino) {
                elementoFolhaDestino.classList.add("ativo");
            }
        });
    });

        // --- 3.4. BOTÃO RETORNO AO TOPO ---
    const botaoRetornoTopo = document.getElementById("botaoRetornoTopo");

    if (botaoRetornoTopo) {
        const observadorTopo = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (!entrada.isIntersecting) {
                    botaoRetornoTopo.classList.add("visivel");
                } else {
                    botaoRetornoTopo.classList.remove("visivel");
                }
            });
        }, { threshold: 0.1 });

        const secaoInicio = document.getElementById("inicio");
        if (secaoInicio) observadorTopo.observe(secaoInicio);

        botaoRetornoTopo.addEventListener("click", () => {
            const home = document.getElementById("inicio");
            if (home) {
                home.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    // --- 3.5. VALIDAÇÃO E ENVIO DO FORMULÁRIO ---
    const formulario = document.getElementById("formularioContato");
    
    function exibirAlerta(mensagem, status) {
        const alertaAntigo = document.querySelector(".notificacao-toast");
        if (alertaAntigo) alertaAntigo.remove();

        const toast = document.createElement("div");
        toast.className = `notificacao-toast ${status}`;

        const icone = status === "sucesso" ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-circle-exclamation"></i>';
        toast.innerHTML = `${icone} <span>${mensagem}</span>`;

        document.body.appendChild(toast);
        setTimeout(() => {
            toast.classList.add("mostrar");
        }, 50);
        setTimeout(() => {
            toast.classList.remove("mostrar");
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    if (formulario) {
        formulario.addEventListener("submit", async (evento) => {
            evento.preventDefault();

            const nome = document.getElementById("campoNome").value.trim();
            const email = document.getElementById("campoEmail").value.trim();
            const assunto = document.getElementById("campoAssunto").value.trim();
            const mensagem = document.getElementById("campoMensagem").value.trim();

            // 1. Validação de campos vazios
            if (nome === "" || email === "" || assunto === "" || mensagem === "") {
                exibirAlerta("Por favor, preencha todos os campos obrigatórios.", "erro");
                return;
            }

            // 2. Validação para testar o formato do e-mail
            const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!padraoEmail.test(email)) {
                exibirAlerta("Insira um endereço de e-mail válido (exemplo@dominio.com).", "erro");
                return;
            }

            // 3. Target the submit button to handle loading states
            const submitBtn = formulario.querySelector('button[type="submit"]');
            const btnTextSpan = submitBtn.querySelector('.texto-botao-enviar');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = "Enviando...";
            submitBtn.disabled = true;

            const payload = {
            access_key: "168c9d88-e2aa-418e-a10a-10112e5cab6c",
            name: nome,
            email: email,
            subject: assunto,
            message: mensagem
            };

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (response.ok) {
                    formulario.reset();
                    exibirAlerta("Mensagem enviada com sucesso! Obrigado pelo contato.", "sucesso");
                } else {
                    exibirAlerta("Erro ao enviar: " + data.message, "erro");
                }

            } catch (error) {
                exibirAlerta("Algo deu errado. Verifique sua conexão e tente novamente.", "erro");
            } finally {
                const currentTextSpan = formulario.querySelector('.texto-botao-enviar');
                if (currentTextSpan) {
                    currentTextSpan.textContent = originalText;
                }
                submitBtn.disabled = false;
            }
        });
    }
});

    