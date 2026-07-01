// const cria uma variável constante, ou seja, que não será reatribuída depois
// candidates é um objeto que guarda os candidatos disponíveis na urna
const candidates = {
  // "13" é o número do candidato
  "13": {
    // name guarda o nome do candidato
    name: "Lula",

    // photo guarda o link da imagem do candidato
    photo: "https://orinocotribune.com/wp-content/uploads/2022/10/1667172001-127431502lulapromo.jpg"
  },

  // Segundo candidato cadastrado
  "14": {
    name: "Renan Santos",
    photo: "https://tmc.com.br/wp-content/uploads/2026/05/renan-santos-3-762x422.jpg.webp"
  },
  // Terceiro candidato cadastrado
  "22": {
    name: "Flávio Bolsonaro",
    photo: "https://www.dm.com.br/wp-content/uploads/2026/05/Flavio-Bolsonaro-620x620-1.jpg"
  },
  // Quarto candidato cadastrado
  "30": {
    name: "Ronaldo Caiado",
    photo: "https://s2-oglobo.glbimg.com/q76WwSK8F7rvb9tA__pQIM6ty4Y=/0x0:4614x3076/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2024/r/D/QhsktpTPq1m03fboLeRA/109001451-pa-brasilia-df-31-10-2024-governador-de-goias-ronaldo-caiado-em-quebra-queixo-no-palacio.jpg"
  }
};

// let cria uma variável que pode mudar durante o programa
// voteNumber guarda o número digitado pelo usuário
let voteNumber = "";

// function cria uma função, ou seja, um bloco de código que pode ser chamado depois
// addNumber será chamada quando o usuário clicar em um botão numérico
function addNumber(num) {
  // if cria uma condição: o código dentro dele só roda se a condição for verdadeira
  // length verifica o tamanho do texto guardado em voteNumber
  // !== significa "diferente de"
  if (voteNumber.length < 2 && voteNumber !== "BR") {
    // += adiciona o novo número ao valor que já existe na variável
    voteNumber += num;

    // document representa a página HTML
    // getElementById busca um elemento pelo id
    // value altera o valor exibido no input
    document.getElementById("numInput").value = voteNumber;

    // Chama a função que mostra o candidato na tela
    showCandidate();
  }
}

// Função responsável por mostrar o candidato de acordo com o número digitado
function showCandidate() {
  // Busca no HTML a área onde aparecem a imagem e o nome do candidato
  const candidateInfo = document.getElementById("candidateInfo");

  // Verifica se existe um candidato com o número digitado
  if (candidates[voteNumber]) {
    // Guarda o candidato encontrado em uma variável
    const candidate = candidates[voteNumber];

    // innerHTML altera o conteúdo HTML dentro de um elemento
    // Template string usa crase ` ` para montar textos com variáveis
    candidateInfo.innerHTML = `
      <img src="${candidate.photo}" alt="Foto do candidato">
      <p>${candidate.name}</p>
    `;
  } else {
    // Caso o número digitado não exista na lista de candidatos
    candidateInfo.innerHTML = `
      <img 
        src="https://http2.mlstatic.com/D_NQ_NP_850984-MLB93650960983_092025-O-kit-7-braso-da-republica-do-brasil-4cm-em-metal-folheado.webp" 
        alt="Imagem inicial da urna"
      >
      <p>Candidato não encontrado</p>
    `;
  }
}

// Função chamada pelo botão Corrige
function correct() {
  // Limpa o número guardado na variável
  voteNumber = "";

  // Limpa o campo onde aparece o número digitado
  document.getElementById("numInput").value = "";

  // Volta o visor para a mensagem inicial
  document.getElementById("candidateInfo").innerHTML = `
    <img 
      src="https://github.com/Yurimeds/urnaeletronica/blob/main/presidente.png?raw=true" 
      alt="Imagem inicial da urna"
    >
    <p>Digite o número</p>
  `;
}

// Função chamada pelo botão BR, usado para votar em branco
function voteBlank() {
  // Define o voto como branco
  voteNumber = "BR";

  // Mostra BR no campo do número
  document.getElementById("numInput").value = "BR";

  // Mostra a mensagem de voto em branco no visor
  document.getElementById("candidateInfo").innerHTML = `
    <p>Voto em Branco</p>
  `;
}

// Função chamada pelo botão Confirma
function confirmVote() {
  // Verifica se nenhum número foi digitado
  if (voteNumber === "") {
    // alert mostra uma mensagem na tela
    alert("Insira o número do candidato.");

    // return encerra a função neste ponto
    return;
  }

  // Verifica se o voto é branco
  if (voteNumber === "BR") {
    alert("Voto em branco confirmado!");

    // Depois de confirmar, limpa a urna
    correct();
    return;
  }

  // Verifica se o número digitado pertence a algum candidato
  if (candidates[voteNumber]) {
    alert(`Voto confirmado em ${candidates[voteNumber].name}!`);

    // Depois de confirmar, limpa a urna
    correct();
  } else {
    // Caso o número não seja de nenhum candidato
    alert("Número inválido. Corrija e tente novamente.");
  }
}