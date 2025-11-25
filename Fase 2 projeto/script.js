// script.js

function adicionarAoCarrinho(nome, valor) {
    alert("Você adicionou ao carrinho:\n" + nome + "\nValor: " + valor);
}
// Função para o Formulário de Cadastro
function realizarCadastro(event) {
    // Evita que a página recarregue ao enviar o formulário
    event.preventDefault();

    // Pega os valores digitados nos campos
    let nome = document.getElementById("nomeCliente").value;
    let pet = document.getElementById("nomePet").value;
    let especie = document.getElementById("especiePet").value;

    // Exibe o alerta de sucesso
    alert("Parabéns, " + nome + "!\n\nO seu pet " + pet + " (" + especie + ") foi cadastrado com sucesso.\nEm breve entraremos em contato!");
    
    // Opcional: Limpa os campos do formulário após o cadastro?
    // document.getElementById("nomeCliente").value = "";
    // document.getElementById("emailCliente").value = "";
    // document.getElementById("nomePet").value = "";
}