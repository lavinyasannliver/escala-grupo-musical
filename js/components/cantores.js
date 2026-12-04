import { StorageService } from "../services/storage.js";

export const CantoresComponent = {
    async render() {
        const cantores = await StorageService.getCantores();
        const isAdmin = StorageService.isAdminAuthenticated();

        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2 style="margin-bottom: 0.5rem;">Gerenciamento de Cantores</h2>
                <p style="margin-bottom: 1.5rem; color: #64748b;">Consulte a lista de vocalistas e integrantes do grupo musical.</p>

                ${isAdmin ? `
                    <div class="card" style="background-color: #fafbfc; border: 2px dashed #b84a62; margin-bottom: 2rem; padding: 1.5rem;">
                        <h3 style="margin-bottom: 1rem; color: var(--primary-color);">Cadastrar Novo Cantor</h3>
                        <form id="form-add-cantor" class="form-inline">
                            <input type="text" id="nome-cantor" placeholder="Nome completo do cantor(a)" required class="form-control">
                            <button type="submit" class="btn btn-success">Cadastrar</button>
                        </form>
                    </div>
                ` : ``}

                <div class="table-responsive" style="margin-top: 1rem;">
                    <table class="data-table" style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="border-bottom: 2px solid #e2e8f0;">
                                <th style="padding: 0.8rem; text-align: left;">Nome do Cantor(a)</th>
                                <th style="padding: 0.8rem; text-align: left;">Status</th>
                                ${isAdmin ? '<th style="padding: 0.8rem; text-align: right;">Ações</th>' : ""}
                            </tr>
                        </thead>
                        <tbody>
                            ${cantores.length === 0 ? `<tr><td colspan="${isAdmin ? 3 : 2}" class="text-center" style="padding: 1.5rem;">Nenhum cantor cadastrado.</td></tr>` : 
                                cantores.map(c => `
                                    <tr style="border-bottom: 1px solid #edf2f7;">
                                        <td style="padding: 0.9rem 0.8rem;"><strong>${c.nome}</strong></td>
                                        <td style="padding: 0.9rem 0.8rem;"><span class="badge active">Ativo</span></td>
                                        ${isAdmin ? `<td style="padding: 0.9rem 0.8rem; text-align: right;"><button class="btn btn-sm btn-danger btn-delete-cantor" data-id="${c.id}">Excluir</button></td>` : ""}
                                    </tr>
                                `).join("")
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    initListeners(onStateChange) {
        const form = document.getElementById("form-add-cantor");
        if (form) {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const input = document.getElementById("nome-cantor");
                if (input && input.value.trim()) {
                    await StorageService.saveCantor(input.value.trim());
                    input.value = "";
                    if (onStateChange) onStateChange();
                }
            });
        }

        document.querySelectorAll(".btn-delete-cantor").forEach(btn => {
            btn.addEventListener("click", async (e) => {
                const id = e.target.getAttribute("data-id");
                if (confirm("Deseja realmente excluir este cantor?")) {
                    await StorageService.deleteCantor(id);
                    if (onStateChange) onStateChange();
                }
            });
        });
    }
};
