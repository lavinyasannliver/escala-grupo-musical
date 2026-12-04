import { StorageService } from "../services/storage.js";

export const HinosComponent = {
    async render() {
        const hinos = await StorageService.getHinos();
        const isAdmin = StorageService.isAdminAuthenticated();

        return `
            <div class="card">
                <h2>Repertório de Hinos</h2>
                <p>Consulte hinos com seus respectivos tons, versões e links de referência.</p>

                ${isAdmin ? `
                    <div class="card" style="background-color: #fafbfc; border: 2px dashed #b84a62; margin-top: 1.5rem;">
                        <h3>Cadastrar Novo Hino</h3>
                        <form id="form-add-hino" class="form-grid" style="margin-top: 1rem;">
                            <div class="form-group">
                                <label for="hino-titulo">Título do Hino *</label>
                                <input type="text" id="hino-titulo" placeholder="Ex: Grandioso És Tu" required class="form-control">
                            </div>
                            <div class="form-group">
                                <label for="hino-tom">Tom *</label>
                                <input type="text" id="hino-tom" placeholder="Ex: G, C, Dm" required class="form-control">
                            </div>
                            <div class="form-group">
                                <label for="hino-versao">Versão / Cantor</label>
                                <input type="text" id="hino-versao" placeholder="Ex: Harpa Cristã / Isaias Saad" class="form-control">
                            </div>
                            <div class="form-group">
                                <label for="hino-link">Link de Referência (YouTube/Cifra)</label>
                                <input type="url" id="hino-link" placeholder="https://..." class="form-control">
                            </div>
                            <div class="form-group full-width">
                                <label for="hino-obs">Observações</label>
                                <input type="text" id="hino-obs" placeholder="Ex: Andamento alegre, solo de guitarra..." class="form-control">
                            </div>
                            <div class="form-group full-width">
                                <button type="submit" class="btn btn-success">Cadastrar Hino</button>
                            </div>
                        </form>
                    </div>
                ` : ``}

                <div class="search-box" style="margin-top: 1.5rem; margin-bottom: 1rem;">
                    <input type="text" id="search-hino" placeholder="Pesquisar hino por título ou tom..." class="form-control">
                </div>

                <div class="hinos-list-container" style="margin-top: 1rem;">
                    ${hinos.length === 0 ? `<p style="text-align: center; color: #718096; padding: 2rem;">Nenhum hino cadastrado.</p>` : 
                        hinos.map(h => `
                            <div class="hino-card-item" data-titulo="${h.titulo.toLowerCase()}" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.2rem; margin-bottom: 1rem; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.5rem;">
                                    <h4 style="color: var(--primary-color); font-size: 1.1rem; font-weight: 700;">${h.titulo}</h4>
                                    <span class="badge-tom">${h.tom}</span>
                                </div>
                                <p style="font-size: 0.9rem; color: #4a5568; margin-bottom: 0.3rem;"><strong>Versão:</strong> ${h.versao || "Geral"}</p>
                                ${h.link ? `<p style="font-size: 0.9rem; margin-bottom: 0.3rem;"><a href="${h.link}" target="_blank" class="link-ref">Ouvir / Cifra</a></p>` : ""}
                                ${h.obs ? `<p style="font-size: 0.85rem; color: #718096; font-style: italic; margin-bottom: 0.5rem;">Obs: ${h.obs}</p>` : ""}
                                
                                ${isAdmin ? `
                                    <div style="display: flex; justify-content: flex-end; margin-top: 0.8rem; border-top: 1px solid #f1f5f9; padding-top: 0.6rem;">
                                        <button class="btn btn-sm btn-danger btn-delete-hino" data-id="${h.id}">Excluir Hino</button>
                                    </div>
                                ` : ""}
                            </div>
                        `).join("")
                    }
                </div>
            </div>
        `;
    },

    initListeners(onStateChange) {
        const form = document.getElementById("form-add-hino");
        if (form) {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const titulo = document.getElementById("hino-titulo").value;
                const tom = document.getElementById("hino-tom").value;
                const versao = document.getElementById("hino-versao").value;
                const link = document.getElementById("hino-link").value;
                const obs = document.getElementById("hino-obs").value;

                await StorageService.saveHino({ titulo, tom, versao, link, obs });
                if (onStateChange) onStateChange();
            });
        }

        document.querySelectorAll(".btn-delete-hino").forEach(btn => {
            btn.addEventListener("click", async (e) => {
                const id = e.target.getAttribute("data-id");
                if (confirm("Deseja realmente excluir este hino do repertório?")) {
                    await StorageService.deleteHino(id);
                    if (onStateChange) onStateChange();
                }
            });
        });

        const searchInput = document.getElementById("search-hino");
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                const term = e.target.value.toLowerCase();
                const cards = document.querySelectorAll(".hino-card-item");
                cards.forEach(card => {
                    const titulo = card.getAttribute("data-titulo") || "";
                    if (titulo.includes(term)) {
                        card.style.display = "";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        }
    }
};
