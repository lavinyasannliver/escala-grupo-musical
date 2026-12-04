import { StorageService } from "../services/storage.js";

export const AuthComponent = {
    render() {
        const isAdmin = StorageService.isAdminAuthenticated();
        return `
            <div class="card auth-card" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 0.5rem; color: var(--primary-color);">Area Administrativa (Lider / Assistente)</h3>
                ${isAdmin ? `
                    <p class="success-msg" style="margin-top: 1rem;">Voce esta autenticado como Administrador.</p>
                    <button id="btn-logout" class="btn btn-danger" style="margin-top: 0.8rem;">Sair / Bloquear Edicao</button>
                ` : `
                    <p style="margin-top: 0.5rem; margin-bottom: 1.2rem; color: #64748b;">Digite a senha de acesso administrativo para cadastrar e gerenciar cantores e hinos.</p>
                    <div class="form-group" style="margin-bottom: 1.2rem;">
                        <label for="admin-pin" style="font-weight: 600; color: var(--primary-color);">Senha / PIN:</label>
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
                    alert("Senha incorreta! (Dica padrao para teste: 1234)");
                }
            });
        }

        if (btnLogout) {
            btnLogout.addEventListener("click", () => {
                StorageService.setAdminAuthenticated(false);
                alert("Sessao encerrada.");
                if (onAuthChange) onAuthChange();
            });
        }
    }
};
