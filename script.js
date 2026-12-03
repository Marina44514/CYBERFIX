
// CYBERFIX - SMART IT DIAGNOSTIC SYSTEM

let historico = JSON.parse(localStorage.getItem("cyberfixHistorico")) || [];

const problemas = {
    lento: {
        nome: "Computador lento",
        causa: "Excesso de programas activos, pouca memória disponível ou armazenamento sobrecarregado.",
        solucao: "Feche programas desnecessários, verifique os programas de arranque e liberte espaço no disco.",
        nivel: "MÉDIO"
    },

    internet: {
        nome: "Problemas de Internet",
        causa: "Falha na ligação Wi-Fi, configuração de rede ou problema no router.",
        solucao: "Verifique a ligação, confirme se o router está ligado e teste a rede noutro dispositivo.",
        nivel: "MÉDIO"
    },

    arranque: {
        nome: "Falha no arranque",
        causa: "Possível falha de alimentação, configuração de arranque ou problema no sistema operativo.",
        solucao: "Verifique os cabos de alimentação e procure assistência técnica se o computador continuar sem iniciar.",
        nivel: "ALTO"
    },

    armazenamento: {
        nome: "Pouco espaço de armazenamento",
        causa: "Acumulação de ficheiros temporários, aplicações e outros dados.",
        solucao: "Analise os ficheiros armazenados e utilize a ferramenta de limpeza de disco do sistema.",
        nivel: "BAIXO"
    }
};

// 1. SISTEMA DE DIAGNÓSTICO

function diagnosticar(tipo) {

    const problema = problemas[tipo];

    if (!problema) return;

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <div class="tag">ANÁLISE CONCLUÍDA</div>
        <br>
        <h3>◈ ${problema.nome}</h3>
        <p><strong>Possíveis causas:</strong></p>
        <p>${problema.causa}</p>
        <br>
        <p><strong>Solução recomendada:</strong></p>
        <p>${problema.solucao}</p>
        <br>
        <p><strong>Nível de atenção:</strong> ${problema.nivel}</p>
        <br>
        <span class="system-status">● Diagnóstico registado com sucesso</span>
    `;

    guardarDiagnostico(problema);

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// 2. GUARDAR HISTÓRICO

function guardarDiagnostico(problema) {

    const registo = {
        nome: problema.nome,
        nivel: problema.nivel,
        data: new Date().toLocaleString("pt-PT")
    };

    historico.unshift(registo);

    historico = historico.slice(0, 50);

    localStorage.setItem(
        "cyberfixHistorico",
        JSON.stringify(historico)
    );

    actualizarDashboard();
}

// 3. ACTUALIZAR DASHBOARD

function actualizarDashboard() {

    document.getElementById("totalDiagnosticos").textContent =
        historico.length;

    document.getElementById("totalProblemas").textContent =
        historico.length;

    mostrarHistorico();
    atualizarGrafico();
}

// 4. MOSTRAR HISTÓRICO

function mostrarHistorico() {

    const lista = document.getElementById("historicoLista");

    if (historico.length === 0) {
        lista.innerHTML =
            "<p>Ainda não existem diagnósticos registados.</p>";
        return;
    }

    lista.innerHTML = historico.map(item => `
        <div class="history-item">
            <div>
                <strong>${item.nome}</strong>
                <br>
                <span>${item.data}</span>
            </div>
            <span>Nível: ${item.nivel}</span>
        </div>
    `).join("");
}

// 5. LIMPAR HISTÓRICO

function limparHistorico() {

    if (confirm("Tens a certeza de que pretendes limpar o histórico?")) {

        historico = [];

        localStorage.removeItem("cyberfixHistorico");

        actualizarDashboard();

        document.getElementById("resultado").innerHTML = `
            <h3>Histórico actualizado</h3>
            <p>Os registos foram removidos.</p>
        `;
    }
}

// 6. MONITOR DO SISTEMA

function monitorizarSistema() {

    document.getElementById("platform").textContent =
        navigator.platform || "Não disponível";

    document.getElementById("browser").textContent =
        navigator.userAgent.includes("Edg") ? "Microsoft Edge" :
        navigator.userAgent.includes("Chrome") ? "Google Chrome" :
        navigator.userAgent.includes("Firefox") ? "Mozilla Firefox" :
        "Outro navegador";

    document.getElementById("resolution").textContent =
        screen.width + " x " + screen.height;

    verificarInternet();
}

// 7. VERIFICAR LIGAÇÃO À INTERNET

function verificarInternet() {

    const estado = document.getElementById("internetStatus");
    const detalhe = document.getElementById("internetDetails");

    if (navigator.onLine) {
        estado.textContent = "ONLINE";
        detalhe.textContent = "Ligação de rede disponível";
    } else {
        estado.textContent = "OFFLINE";
        detalhe.textContent = "Sem ligação de rede";
    }
}

window.addEventListener("online", verificarInternet);
window.addEventListener("offline", verificarInternet);

// 8. INICIAR SISTEMA

actualizarDashboard();
monitorizarSistema();

console.log("CYBERFIX iniciado com sucesso!");

// CYBERFIX ASSISTANT

function responder(tipo) {

    const problema = problemas[tipo];

    if (!problema) return;

    document.getElementById("pergunta").textContent =
        "Análise concluída!";

    document.getElementById("respostas").innerHTML = "";

    document.getElementById("resultadoAssistente").innerHTML = `
        <h3>◈ ${problema.nome}</h3>
        <p><strong>Possíveis causas:</strong> ${problema.causa}</p>
        <p><strong>Solução:</strong> ${problema.solucao}</p>
        <p><strong>Nível de atenção:</strong> ${problema.nivel}</p>
        <p>Esta análise é orientativa e não substitui uma avaliação técnica.</p>
    `;

    guardarDiagnostico(problema);
}

function reiniciarAssistente() {

    document.getElementById("pergunta").textContent =
        "O que está a acontecer com o seu computador?";

    document.getElementById("respostas").innerHTML = `
        <button onclick="responder('lento')">Está muito lento</button>
        <button onclick="responder('internet')">Não consigo aceder à Internet</button>
        <button onclick="responder('arranque')">Não consegue iniciar</button>
        <button onclick="responder('armazenamento')">Está sem espaço</button>
    `;

    document.getElementById("resultadoAssistente").innerHTML = "";
}

// 9. ACTUALIZAR GRÁFICO

function atualizarGrafico() {

    const tipos = {
        lento: "lento",
        internet: "internet",
        arranque: "arranque",
        armazenamento: "armazenamento"
    };

    const contagens = {
        lento: 0,
        internet: 0,
        arranque: 0,
        armazenamento: 0
    };

    historico.forEach(item => {
        const tipo = Object.keys(problemas).find(
            chave => problemas[chave].nome === item.nome
        );

        if (tipo) {
            contagens[tipo]++;
        }
    });

    const maior = Math.max(1, ...Object.values(contagens));

    Object.keys(contagens).forEach(tipo => {

        const barra = document.getElementById("barra" +
            tipo.charAt(0).toUpperCase() + tipo.slice(1));

        const valor = document.getElementById("valor" +
            tipo.charAt(0).toUpperCase() + tipo.slice(1));

        barra.style.width = (contagens[tipo] / maior * 100) + "%";
        valor.textContent = contagens[tipo];
    });
}
// DESTACAR MENU ACTIVO
const linksMenu = document.querySelectorAll(".sidebar a");

linksMenu.forEach(link => {
    link.addEventListener("click", function () {
        linksMenu.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});
