import api from "./api.js";

async function login(email, senha) {

    return api("/auth/login", {
        method: "POST",
        body: JSON.stringify({
            email,
            senha
        })
    });
}

async function cadastrar(nome, email, senha) {

    return api("/auth/cadastro", {
        method: "POST",
        body: JSON.stringify({
            nome,
            email,
            senha
        })
    });
}

async function logout() {

    return api("/auth/logout", {
        method: "POST"
    });
}

export {
    login,
    cadastrar,
    logout
};