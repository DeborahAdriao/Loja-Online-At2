function adicionarProduto(nome, preco) {
    const lista = document.getElementById('lista-produtos');
    const item = document.createElement("li");
    item.textContent = nome + " - R$ " + preco;
    lista.appendChild(item);
}

$(document).ready(function() {
    
    $("#btn-detalhes").click(function() {
        $("#detalhes").toggle();
    });

    $("#btn-limpar").click(function() {
        $("#mensagem").text("");
    });

});

adicionarProduto("Vestido", "240.00");