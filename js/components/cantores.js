import { StorageService } from '../services/storage.js';

export const CantoresComponent = {
    async render() {
        const cantores = await StorageService.getCantores();
        const isAdmin = StorageService.isAdminAuthenticated();

        return `
            <div class="card">
                <h2>Gerenciamento de Cantores</h2>
                <p>Cadastre e gerencie os vocalistas e integrantes do grupo musical.</p>

                ${isAdmin ? `
                    <form id="form-add-cantor" class="form-inline">
                        <input type="text" id="nome-cantor" placeholder="Nome completo do cantor(a)" required class="form-control">
                        <button type="submit" class="btn btn-success">Cadastrar Cantor</button>
                    </form>
                ` : `
                    <p class="info-notice">ðŸ”’ FaÃ§a login na aba <strong>Ãrea Admin</strong> para cadastrar ou remover cantores.</p>
                `}

                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Nome do Cantor(a)</th>
                                <th>Status</th>
                                ${isAdmin ? '<th>AÃ§Ãµes</th>' : ''}
                            </tr>
                        </thead>
                        <tbody>
                            ${cantores.length === 0 ? `<tr><td colspan="${isAdmin ? 3 : 2}" class="text-center">Nenhum cantor cadastrado.</td></tr>` : 
                                cantores.map(c => `
                                    <tr>
                                        <td><strong>${c.nome}</strong></td>
                                        <td><span class="badge active">Ativo</span></td>
                                        ${isAdmin ? `<td><button class="btn btn-sm btn-danger btn-delete-cantor" data-id="${c.id}">Excluir</button></td>` : ''}
                                    </tr>
                                `).join('')
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    initListeners(onStateChange) {
        const form = document.getElementById('form-add-cantor');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const input = document.getElementById('nome-cantor');
                if (input && input.value.trim()) {
                    await StorageService.saveCantor(input.value.trim());
                    input.value = '';
                    if (onStateChange) onStateChange();
                }
            });
        }

        document.querySelectorAll('.btn-delete-cantor').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                if (confirm('Deseja realmente excluir este cantor?')) {
                    await StorageService.deleteCantor(id);
                    if (onStateChange) onStateChange();
                }
            });
        });
    }
};




