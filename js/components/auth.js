import { StorageService } from "../services/storage.js";

export const AuthComponent = {
    render() {
        const isAdmin = StorageService.isAdminAuthenticated();
        return `
            <div class="card auth-card">
                <h3>Área Administrativa (Líder / Assistente)</h3>
                ${isAdmin ? `
                    <p class="success-msg" style="margin-top: 1rem;">Você está autenticado como Administrador.</p>
                    <button id="btn-logout" class="btn btn-danger" style="margin-top: 0.5rem;">Sair / Bloquear Edição</button>
                ` : `
                    <p style="margin-top: 0.5rem; margin-bottom: 1rem;">Digite a senha de acesso administrativo para cadastrar e gerenciar cantores e hinos.</p>
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label for="admin-pin">Senha / PIN:</label>
                        <input type="password" id="admin-pin" placeholder="Ex: 1234" class="form-control" style="margin-top: 0.3rem;">
                    </div>
                    <button id="btn-login" class="btn btn-primary">Entrar como Admin</button>
                `}
            </div>
        `;
    },

    initListeners(onAuthChange) {
        const btnLogin = document.getElementById("btn-login");
        const btnLogout = document.getElementById("btn-logout");

        if (btnLogin) {
            btnLogin.addEventListener("click", () => {
                const pinInput = document.getElementById("admin-pin");
                const pin = pinInput ? pinInput.value.trim() : "";
                if (pin === "1234" || pin === "lider2026" || pin === "admin") {
                    StorageService.setAdminAuthenticated(true);
                    alert("Autenticado com sucesso!");
                    if (onAuthChange) onAuthChange();
                } else {
                    alert("Senha incorreta! (Dica padrão para teste: 1234)");
                }
            });
        }

        if (btnLogout) {
            btnLogout.addEventListener("click", () => {
                StorageService.setAdminAuthenticated(false);
                alert("Sessão encerrada.");
                if (onAuthChange) onAuthChange();
            });
        }
    }
};
