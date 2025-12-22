// frontend/js/api.js (NOVO ARQUIVO - SIMPLES)
const API_URL = 'http://localhost:3000';

// 1. Busca categorias da API Node.js
export async function carregarCategorias() {
    try {
        const response = await fetch(`${API_URL}/categorias`);
        const categorias = await response.json();
        return categorias;
    } catch (error) {
        console.log("Usando Firebase como fallback...");
        // SE API falhar, usa Firebase (seu código atual)
        return carregarCategoriasFirebase();
    }
}

// 2. Função original do Firebase (SEU CÓDIGO - mantém igual)
async function carregarCategoriasFirebase() {
    // COLE AQUI SUA FUNÇÃO ATUAL DO firebase.js
    // Ela continua funcionando normalmente!
}