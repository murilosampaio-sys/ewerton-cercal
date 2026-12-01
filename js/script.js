const formNota = document.getElementById("form-nota"); //seleciona o formulário de nota
const inputNota = document.getElementById("nota"); //seleciona o campo input de ler
const mensagemResultado = document.getElementById("mensagem-resultado"); //seleciona o paragrafo vazio onde a mensagem vai aparecer depois

 // let declara variáveis mutaaveis que funcionam apenas no escopo de blocos ali inseridas.
let somaNotas = 0; //cria a soma das notas
let totalVotos = 0;//cria o total


formNota.addEventListener("submit", function (event) { // fica "esperando o evento acontecer" para fazer , só dispara a ordem quando o formulário é enviado.
    event.preventDefault();// impede que a página recarregue oq acontece em todas os forms por padrão 

   
    const nota = Number(inputNota.value); // transforma string para um número
    somaNotas += nota; // soma a nova nota nova ao total(inica em zero e vai somando)
    totalVotos++;      // aumenta em +1 a quantidade de avaliações enviadas

    const media = (somaNotas / totalVotos).toFixed(1);   // cria a variavel média, calcula a média por meion de um cálculo, e arredonda para 1 casa decimal(to fixed)

    // cria estrutura condicional para que mensahem aparecer caso tal nota que  o professor ganhe
    if (nota === 10) {
        // crases (`) permitem misturar texto com variáveis usando ${variavel}, tipo o fstring do python.
        mensagemResultado.textContent = `Nota 10! O melhor do SESI SENAI! (Média atual: ${media})`;
        mensagemResultado.style.color = "green"; //adicina cor verde para o resultado
    } else if (nota >= 7) {
        mensagemResultado.textContent = `Você deu nota ${nota}. Obrigado pelo feedback! (Média atual: ${media})`;
        mensagemResultado.style.color = "#1f2937";
    } else {
        mensagemResultado.textContent = `Nota ${nota}? Que isso, o professor merece mais! (Média atual: ${media})`;
        mensagemResultado.style.color = "red";
    }

    //"reseta" a caixinha de digitar para deixar pronta para o próximo evento.
    inputNota.value = "";
});

const frases = [ // cria um array com frases icônicas topzeras
    '"No comando do Historiador, o aluno irá coletar informações, escutar conversas, interagir com objetos, enfim, vivenciar o conflito."',
    '"A tecnologia não é neutra: ela carrega história, cultura e impacto ambiental."',
    '"Conectar o passado com o código transforma a forma como preservamos a nossa memória."',
    '"Antes de programar a solução, é preciso entender o problema humano por trás dela."'
];

// Busca o botão e o parágrafo vazio onde a frase vai aparecer
const btnFrase = document.getElementById("btn-frase"); //procura e seleciona o botão da frase pelo id
const fraseExibida = document.getElementById("frase-exibida");  //seleciona o parágrafo vazio onde a frase vai aparecer.


btnFrase.addEventListener("click", function () { // executa a ordem toda vez que o botão for clicado
   
    const indiceAleatorio = Math.floor(Math.random() * frases.length);   // Math.random() gera um número decimal entre 0 e 0.99... . Math.Floor arredonda o número para baixo, frases.lenght é o tamanho da lisa, tipo, o número de índices que tem. 
    //nesta parte é criado a variável Indice aleátorio que basicamente o math random cria o núm aleatório e esse número é multiplicado pela quantidade de índices que tem na lista, e depois o número que der é arredonda para baixo e o número do indice que der é a frase

   
    fraseExibida.textContent = frases[indiceAleatorio]; //coloca a frase sorteada dentro do parágrafo no HTML
});

// Busca o botão de copiar e o <span> vazio que fica ao lado dele
const btnCopiar = document.getElementById("btn-copiar"); //seleciona pelo id o botão copiar 
const avisoCopiado = document.getElementById("aviso-copiado"); //seleciona pelo id o span que vai aparecer na tela


btnCopiar.addEventListener("click", function () { // executa a ordem quando o usuário clica no botão "Copiar E-mail"
  
    navigator.clipboard.writeText("ewerton.cercal@univille.br");  // copia o endereço de e-mail direto para a área de transferência (Ctrl + C)

    avisoCopiado.textContent = "E-mail copiado!"; // escreve a confirmação dentro do <span> ao lado do botão

    setTimeout(function () { 
    // cria um temporizador, ou seja ele espera 2000 milissegundos (2 segundos) mostrando o aviso e depois ele apaga o aviso da tela
        avisoCopiado.textContent = "";
    }, 2000);
});