import api from "./api.js";

async function listarProdutos() {

    return api("/produtos");

}

async function criarProduto(produto) {

    return api("/produtos", {
        method: "POST",
        body: JSON.stringify(produto)
    });

}

async function atualizarProduto(id, produto) {

    return api(`/produtos/${id}`, {
        method: "PUT",
        body: JSON.stringify(produto)
    });

}

async function excluirProduto(id) {

    return api(`/produtos/${id}`, {
        method: "DELETE"
    });

}

export {
    listarProdutos,
    criarProduto,
    atualizarProduto,
    excluirProduto
};