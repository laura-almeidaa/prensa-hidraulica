// Mapeamento dos elementos (Variáveis Globais)

const display = document.getElementById("display");
const loading = document.getElementById("loading");
const erro = document.getElementById("erro");

const valorPressao = document.getElementById("valor-pressao");
const statusSistema = document.getElementById("status");
const barra = document.getElementById("barraPressao");


// Função principal

async function monitorarPressao(){

    // FASE 1 - Preparação

    erro.classList.add("d-none");

    loading.classList.remove("d-none");

    display.style.opacity = "0.4";

    try{
        

        // FASE 2 - Requisição

        const resposta = await fetch(
            "https://api.inexistente.com)"
        );

        // FASE 3 - Validação

        if(!resposta.ok){
            throw new Error(
                `Erro HTTP: ${resposta.status}`
            );
        }

        // FASE 4 - Processamento

        const dados = await resposta.json();

        // Simulação da pressão

        const pressao = dados.id * 25;
        // id=1 => 25 BAR

        // FASE 5 - Atualização da Interface

        valorPressao.innerText =
            `${pressao.toFixed(1)} BAR`;

        valorPressao.classList.remove("offline");
        valorPressao.classList.add("glow");

        statusSistema.innerText = "ONLINE";
        statusSistema.className =
            "badge bg-success";

        barra.style.width = `${pressao}%`;
        barra.innerText = `${pressao}%`;

        if(pressao >= 80){

            barra.className =
                "progress-bar bg-danger";

        }else{

            barra.className =
                "progress-bar bg-success";
        }

    }
    catch(err){

        // FASE 6 - Tratamento de Erro

        console.error(err);

        erro.classList.remove("d-none");

        valorPressao.innerText = "OFFLINE";

        valorPressao.classList.remove("glow");
        valorPressao.classList.add("offline");

        statusSistema.innerText = "SEM CONEXÃO";

        statusSistema.className =
            "badge bg-danger";

        barra.style.width = "0%";
        barra.innerText = "0%";
    }
    finally{

        // FASE 7 - Finalização

        loading.classList.add("d-none");

        display.style.opacity = "1";
    }
}