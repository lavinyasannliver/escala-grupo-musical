import { StorageService } from '../services/storage.js';

export const HinosComponent = {
    async render() {
        const hinos = await StorageService.getHinos();
        const isAdmin = StorageService.isAdminAuthenticated();

        return `
            <div class="card">
                <h2>RepertÃ³rio de Hinos</h2>
                <p>Consulte e cadastre hinos com seus respectivos tons, versÃµes e links de referÃªncia.</p>

                ${isAdmin ? `
                    <form id="form-add-hino" class="form-grid">
                        <div class="form-group">
                            <label for="hino-titulo">TÃ­tulo do Hino *</label>
                            <input type="text" id="hino-titulo" placeholder="Ex: Grandioso Ã‰s Tu" required class="form-control">
                        </div>
                        <div class="form-group">
                            <label for="hino-tom">Tom *</label>
                            <input type="text" id="hino-tom" placeholder="Ex: G, C, Dm" required class="form-control">
                        </div>
                        <div class="form-group">
                            <label for="hino-versao">VersÃ£o / Cantor</label>
                            <input type="text" id="hino-versao" placeholder="Ex: Harpa CristÃ£ / Isaias Saad" class="form-control">
                        </div>
                        <div class="form-group">
                            <label for="hino-link">Link de ReferÃªncia (YouTube/Cifra)</label>
                            <input type="url" id="hino-link" placeholder="https://..." class="form-control">
                        </div>
                        <div class="form-group full-width">
                            <label for="hino-obs">ObservaÃ§Ãµes</label>
                            <input type="text" id="hino-obs" placeholder="Ex: Andamento alegre, solo de guitarra..." class="form-control">
                        </div>
                        <div class="form-group full-width">
                            <button type="submit" class="btn btn-success">Cadastrar Hino</button>
                        </div>
                    </form>
                ` : `
                    <p class="info-notice">ðŸ”’ FaÃ§a login na aba <strong>Ãrea Admin</strong> para cadastrar ou remover hinos.</p>
                `}

                <div class="search-box" style="margin-top: 1.5rem; margin-bottom: 1rem;">
                    <input type="text" id="search-hino" placeholder="Pesquisar hino por tÃ­tulo ou tom..." class="form-control">
                </div>

                <div class="table-responsive">
                    <table class="data-table" id="hinos-table">
                        <thead>
                            <tr>
                                <th>TÃ­tulo</th>
                                <th>Tom</th>
                                <th>VersÃ£o</th>
                                <th>ReferÃªncia</th>
                                <th>ObservaÃ§Ãµes</th>
                                ${isAdmin ? '<th>AÃ§Ãµes</th>' : ''}
                            </tr>
                        </thead>
                        <tbody>
                            ${hinos.length === 0 ? `<tr><td colspan="${isAdmin ? 6 : 5}" class="text-center">Nenhum hino cadastrado.</td></tr>` : 
                                hinos.map(h => `
                                    <tr data-titulo="${h.titulo.toLowerCase()}">
                                        <td><strong>${h.titulo}</strong></td>
                                        <td><span class="badge-tom">${h.tom}</span></td>
                                        <td>${h.versao || '-'}</td>
                                        <td>${h.link ? `<a href="${h.link}" target="_blank" class="link-ref">ðŸ”— Ouvir/Cifra</a>` : '-'}</td>
                                        <td>${h.obs || '-'}</td>
                                        ${isAdmin ? `<td><button class="btn btn-sm btn-danger btn-delete-hino" data-id="${h.id}">Excluir</button></td>` : ''}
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
        // FormulÃ¡rio de cadastro
        const form = document.getElementById('form-add-hino');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const titulo = document.getElementById('hino-titulo').value;
                const tom = document.getElementById('hino-tom').value;
                const versao = document.getElementById('hino-versao').value;
                const link = document.getElementById('hino-link').value;
                const obs = document.getElementById('hino-obs').value;

                await StorageService.saveHino({ titulo, tom, versao, link, obs });
                if (onStateChange) onStateChange();
            });
        }

        // BotÃµes de exclusÃ£o
        document.querySelectorAll('.btn-delete-hino').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                if (confirm('Deseja realmente excluir este hino do repertÃ³rio?')) {
                    await StorageService.deleteHino(id);
                    if (onStateChange) onStateChange();
                }
            });
        });

        // Filtro de busca em tempo real
        const searchInput = document.getElementById('search-hino');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const rows = document.querySelectorAll('#hinos-table tbody tr');
                rows.forEach(row => {
                    const titulo = row.getAttribute('data-titulo') || '';
                    if (titulo.includes(term)) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                });
            });
        }
    }
};




