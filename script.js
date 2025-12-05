// Selecionando os elementos do DOM
const inputTarefa = document.getElementById('input-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTarefas = document.getElementById('lista-tarefas');

// Função para criar uma nova tarefa
function adicionarTarefa() {
    const textoTarefa = inputTarefa.value;

    // Validação: não adicionar se estiver vazio
    if (textoTarefa === '') {
        alert('Por favor, digite uma tarefa!');
        return;
    }

    // 1. Criar o elemento da lista (li)
    const li = document.createElement('li');
    
    // 2. Criar o texto da tarefa (span)
    const span = document.createElement('span');
    span.textContent = textoTarefa;

    // 3. Criar o botão de remover
    const btnRemover = document.createElement('button');
    btnRemover.textContent = 'X';
    btnRemover.classList.add('btn-remover');

    // Adicionar evento de clique para remover o item específico
    btnRemover.onclick = function() {
        listaTarefas.removeChild(li);
    };

    // 4. Montar a estrutura (colocar texto e botão dentro do li)
    li.appendChild(span);
    li.appendChild(btnRemover);

    // 5. Adicionar o li na lista principal (ul)
    listaTarefas.appendChild(li);

    // 6. Limpar o input e focar nele novamente
    inputTarefa.value = '';
    inputTarefa.focus();
}

// Evento de clique no botão "Adicionar"
btnAdicionar.addEventListener('click', adicionarTarefa);

// Extra: Permitir adicionar apertando "Enter" no teclado
inputTarefa.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarTarefa();
    }
});