//Referencia o input
let input = document.querySelector("input[name=tarefa]")
//console.log(input)
//Referencia o botão
let btn = document.querySelector('#botao')
//console.log(btn)
//Referencia a lista
let lista = document.querySelector('#lista')
//console.log(lista)

let tarefas = [
    'Jogar GTA5',
    'Estudar Python',
    'Estudar JavaScript',
    'Ver um filme',
    'Ler um Livro'
];

function renderizarTarefas(){
    for(tarefa of tarefas){
        //console.log(tarefa)

        //Criar o item da lista
        let itemLista = document.createElement('li')
        //adcionar classes ni item da lista
        itemLista.setAttribute('class', 'list-group-item list-group-item-action')
        //criar um texto
        let itemTexto = document.createTextNode(tarefa)
        //Adcionar o texto na lista 
        itemLista.appendChild(itemTexto)
        //Adcionar o item na lista
        lista.appendChild(itemLista)

    }
}

//Executando a função para redenrizar as tarefas
renderizarTarefas();
/*

<li class="list-group-item list-group-item-action">Jogar GTA5</li>
<li class="list-group-item list-group-item-action">Estudar Python</li>
<li class="list-group-item list-group-item-action">Estudar JavaScript</li>
<li class="list-group-item list-group-item-action">Ver um filme</li>
<li class="list-group-item list-group-item-action">Ler um Livro</li>

*/