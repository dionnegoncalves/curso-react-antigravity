const API_URL = import.meta.env.VITE_API_URL ?? ""; // como esse import acessa o .env correto? o VITE_API_URL foi definido no .env do BACKEND, na raiz do projeto. 
// O FRONTEND tem seu PRÓPRIO .env, que fica em .env.development ou .env.local, e esse arquivo é lido pelo Vite. A variável VITE_API_URL do BACKEND não é visível para 
// o FRONTEND por padrão. Por isso precisamos declarar a VITE_API_URL no .env do FRONTEND também. 
// ?? signific Se o valor de import.meta.env.VITE_API_URL for null, undefined, false, 0, NaN ou string vazia, então o valor de API_URL será "". a? 
async function api(endpoint, options = {}) { // caso na for enviado ao options, obj vazio

    const resposta = await fetch(
        `${API_URL}${endpoint}`,
        {
            ...options, // configurações do fetch -> method, body

            credentials: "include", // permite cookies envio

            headers: {
                "Content-Type": "application/json", // formato do corpo da requisição
                ...options.headers
            }
        }
    );

    if (resposta.status === 204) {
        return null;
    }

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            dados.erro || "Erro na requisição."
        );
    }

    return dados;
}

export default api;