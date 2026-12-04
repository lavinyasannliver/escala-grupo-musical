import { StorageService } from '../services/storage.js';

export const AuthComponent = {
    render() {
        const isAdmin = StorageService.isAdminAuthenticated();
        return `
            <div class="card auth-card">
                <h3>Ãrea Administrativa (LÃ­der / Assistente)</h3>
                ${isAdmin ? `
                    <p class="success-msg">ðŸ”“ VocÃª estÃ¡ autenticado como Administrador.</p>
                    <button id="btn-logout" class="btn btn-danger">Sair / Bloquear EdiÃ§Ã£o</button>
                ` : `
                    <p>Digite a senha de acesso administrativo para cadastrar e editar cantores e hinos.</p>
                    <div class="form-group">
                        <label for="admin-pin">Senha / PIN:</label>
                        <input type="password" id="admin-pin" placeholder="Ex: 1234 ou senha" class="form-control">
                    </div>
                    <button id="btn-login" class="btn btn-primary">Entrar como Admin</button>
                `}
            </div>
        `;
    },

    initListeners(onAuthChange) {
        const btnLogin = document.getElementById('btn-login');
        const btnLogout = document.getElementById('btn-logout');

        if (btnLogin) {
            btnLogin.addEventListener('click', () => {
                const pinInput = document.getElementById('admin-pin');
                const pin = pinInput ? pinInput.value.trim() : '';
                // Senha simples padrÃ£o para demonstraÃ§Ã£o/uso local
                if (pin === '1234' || pin === 'lider2026' || pin === 'admin') {
                    StorageService.setAdminAuthenticated(true);
                    alert('Autenticado com sucesso!');
                    if (onAuthChange) onAuthChange();
                } else {
                    alert('Senha incorreta! (Dica padrÃ£o para teste: 1234)');
                }
            });
        }

        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                StorageService.setAdminAuthenticated(false);
                alert('SessÃ£o encerrada.');
                if (onAuthChange) onAuthChange();
            });
        }
    }
};






