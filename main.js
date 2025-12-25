/* eslint-disable @typescript-eslint/no-unused-vars */
let $overlay = document.querySelector("#overlay");
let $criaTarefa = document.querySelector("#criaTarefa");


function abrirModal() {
    $overlay.classList.add("active");
    $criaTarefa.classList.add("active")
}


function fecharModal() {
    $overlay.classList.remove("active");
    $criaTarefa.classList.remove("active");
}

function buscarTarefas() {
    fetch("http://localhost:3000/tarefas")
        .then(res => res.json())
        .then(res => {
            inserirTarefas(res)

        })
} buscarTarefas()

function inserirTarefas(listaDeTarefas) {
    if (listaDeTarefas.length > 0)
        lista.innerHTML = ""
    listaDeTarefas.map(tarefas => {
        lista.innerHTML += `
                <li>
                    <h5>${tarefas.titulo}</h5>
                    <p>${tarefas.descricao}</p>
                    <div class="icone">
                        <i class='bx bx-trash' onclick="deletarTarefa('${tarefas.id}')"></i>
                    </div>
                </li>
            `
    })
}

function novaTarefa() {
    event.preventDefault()
    let tarefa = {
        titulo: titulo.value,
        descricao: descricao.value,
    }

    fetch("http://localhost:3000/tarefas", {
        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify(tarefa)
    })
        .then(res => res.json())
        .then(res => {
            console.log(res)
        })

    fecharModal()
    buscarTarefas()

    let $form = document.querySelector("#criarTarefa form")
    $form.reset()

}

function deletarTarefa(id) {
    fetch(`http://localhost:3000/tarefas/${id}`, {
        method: "DELETE",
    })
        .then(res => res.json())
        .then(res => {
            alert("Tem certeza que quer deletae essa tarefa ?")
            buscarTarefas()
        })
}

function pesquisarTarefa() {

    let $busca = document.querySelector("#busca");
    let $lis = document.querySelectorAll("ul li");

    if ($busca.value.length > 0) {
        $lis.forEach(li => {
            console.log($lis)
            if (li.children[0].innerText.toLowerCase().includes($busca.value.toLowerCase())) {
                li.classList.remove("oculto")
            } else {
                li.classList.add("oculto")
            }

        });
    } else {
        $lis.forEach(li => {
            li.classList.remove("oculto")
        })
    }
}




function alterarTema () {
    
    let $body = document.querySelector("body");
    let $tema = document.querySelector(".tema")

   if($body.style.backgroundColor === "white") {
         $body.style.backgroundColor = "black"
         $tema.src = "/imagens/moon.png"
        

   } else {
     $body.style.backgroundColor = "white"
      $tema.src = "/imagens/night-light.png"
   
     
   }
    
    
}








