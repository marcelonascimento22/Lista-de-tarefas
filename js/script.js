//Referencia o input
let input = document.querySelector("input[name=tarefa]")
//console.log(input)
//Referencia o botão
let btn = document.querySelector('#botao')
//console.log(btn)
//Referencia a lista
let lista = document.querySelector('#lista')
//console.log(lista)
//Card
let card = document.querySelector('.card')

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

//Adcionar um evento de click no botão
btn.onclick = function(){
    //Limpando as msg de error
    limparSpan()

    //Capturando o valor digitado pelo usuario
    let novaTarefa = input.value
    if (novaTarefa !== ''){
        //atualizando o array de tarefas
        tarefas.push(novaTarefa)
        //executando a função para redenrizar as tarefas
        renderizarTarefas()

        //Limpando a barra de adcionar tarefa
        input.value = ''

        //Salvador dados
        salvaDadosNoStorege()
    }else{
        //Limpando as msg de error
        //limparSpan()
        //Adcionando um aviso ao usuário
        //let card = document.querySelector('.card')
        let span = document.createElement('span')

        let msg = document.createTextNode('Você deve digitar uma tarefa!')
        //Adcionando o texto na span
        span.appendChild(msg)
        span.setAttribute('class', 'alert alert-warning')
        //Adcionando a span no card
        card.appendChild(span)
    }
}

//Função para tirar as msgs de error!
function limparSpan(){
    let spans = document.querySelectorAll('span')
    //let card = document.querySelector('.card')

    for(let i = 0; i < spans.length; i++){
        card.removeChild(spans[i])
    }
}


function excluirItem(tar){
    //Remover a tarefa do array
    tarefas.splice(tarefas.indexOf(tar.textContent), 1)
    //Reenderizar a lista
    renderizarTarefas()

    //Salvador dados
    salvaDadosNoStorege()
   // console.log(tar.textContent)

}


function renderizarTarefas(){
    //Limpar a lista antes de renderizar novamente
    lista.innerHTML = ''

    for(tarefa of tarefas){
        //console.log(tarefa)

        //Criar o item da lista
        let itemLista = document.createElement('li')
        //adcionar classes ni item da lista
        itemLista.setAttribute('class', 'list-group-item list-group-item-action')

        //Adcionando função no click
        itemLista.onclick = function(){
            excluirItem(this)
        }
        //criar um texto
        let itemTexto = document.createTextNode(tarefa)
        //Adcionar o texto na lista 
        itemLista.appendChild(itemTexto)
        //Adcionar o item na lista
        lista.appendChild(itemLista)

    }
}

function salvaDadosNoStorege(){
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

//Executando a função para redenrizar as tarefas
renderizarTarefas();

//console.log(tarefas)
//console.log(JSON.stringify(tarefas))
/*

<li class="list-group-item list-group-item-action">Jogar GTA5</li>
<li class="list-group-item list-group-item-action">Estudar Python</li>
<li class="list-group-item list-group-item-action">Estudar JavaScript</li>
<li class="list-group-item list-group-item-action">Ver um filme</li>
<li class="list-group-item list-group-item-action">Ler um Livro</li>

*/