// definição de variáveis pelo id
const input = document.getElementById("tarefaInput");
const botao = document.getElementById("adicionarBtn");
const lista = document.getElementById("listaTarefas");

// Criando função
function adicionarTarefa() {
    const texto = input.value.trim();  //'trim' remover espaços desnecessários
    
    if(texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    // Adicionando item na lista
    const item = document.createElement("li");  //criando lista
    item.innerText = texto;  //'innerText' adicionar texto 

    // Ajuste na lista
    item.addEventListener("click", function() {
        item.classList.toggle("done");
    });

    // Criando botao para remover a lista
    const btnRemover = document.createElement("button");
    btnRemover.innerText = "X";
    btnRemover.addEventListener("click", function(e) {  //'e' evento
        e.stopPropagation();  //impede que a div filho interfira na div pai
        lista.removeChild(item);
    });

    // Adicionar o botao (pra remover) e o item
    item.appendChild(btnRemover);
    lista.appendChild(item);

    input.value = "";
}

botao.addEventListener("click", adicionarTarefa);