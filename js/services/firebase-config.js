// Configuração e inicialização do cliente de banco de dados e autenticação (Firebase / Supabase)
// Pronto para receber as credenciais do ambiente de produção (Custo Zero / Free Tier)

export const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Funções de inicialização do serviço de dados serão implementadas na Sprint 1/2.
export function initDatabase() {
    console.log("Serviço de banco de dados configurado para modo offline/online híbrido.");
}
