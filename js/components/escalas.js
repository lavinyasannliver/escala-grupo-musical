import { StorageService } from "../services/storage.js";

export const EscalasComponent = {
    async render() {
        const escalas = await StorageService.getEscalas();
        const cantores = await StorageService.getCantores();
        const hinos = await StorageService.getHinos();
        const isAdmin = StorageService.isAdminAuthenticated();

        return `
            <div class="card">
                <h2>Escalas dos Cultos</h2>
                <p>Consulte as escalas dominicais ou monte uma nova escala com suporte a alertas inteligentes de hinos.</p>

                ${isAdmin ? `
                    <div class="card" style="background-color: #fafbfc; border: 2px dashed #b84a62; margin-top: 1.5rem;">
                        <h3>Montar Nova Escala de Domingo</h3>
                        <form id="form-add-escala" class="form-grid" style="margin-top: 1rem;">
                            <div class="form-group">
                                <label for="esc-data">Data do Domingo *</label>
                                <input type="date" id="esc-data" required class="form-control">
                            </div>
                            <div class="form-group">
                                <label for="esc-principal">Cantor(a) Principal *</label>
                                <select id="esc-principal" required class="form-control">
                                    <option value="">Selecione o cantor principal...</option>
                                    ${cantores.map(c => `<option value="${c.nome}">${c.nome}</option>`).join("")}
                                </select>
                            </div>
                            <div class="form-group full-width">
                                <label>Backing Vocals (Selecione os integrantes)</label>
                                <div class="checkbox-group" style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.5rem;">
                                    ${cantores.map(c => `
                                        <label style="font-weight: normal; display: flex; align-items: center; gap: 0.3rem;">
                                            <input type="checkbox" name="backing" value="${c.nome}"> ${c.nome}
                                        </label>
                                    `).join("")}
                                </div>
                            </div>
                            <div class="form-group full-width">
                                <label>Hinos do Culto (Selecione até 3 hinos)</label>
                                <div id="hinos-container" style="display: flex; flex-direction: column; gap: 0.8rem; margin-top: 0.5rem;">
                                    <div class="hino-select-row" style="display: flex; gap: 1rem; align-items: center;">
                                        <select name="hino-item" class="form-control hino-dropdown" required>
                                            <option value="">Selecione um hino...</option>
                                            ${hinos.map(h => `<option value="${h.id}">${h.titulo} (Tom: ${h.tom})</option>`).join("")}
                                        </select>
                                        <span class="hino-alerta" style="font-size: 0.85rem; font-weight: 600; min-width: 220px;"></span>
                                    </div>
                                    <div class="hino-select-row" style="display: flex; gap: 1rem; align-items: center;">
                                        <select name="hino-item" class="form-control hino-dropdown">
                                            <option value="">Selecione o 2º hino (opcional)...</option>
                                            ${hinos.map(h => `<option value="${h.id}">${h.titulo} (Tom: ${h.tom})</option>`).join("")}
                                        </select>
                                        <span class="hino-alerta" style="font-size: 0.85rem; font-weight: 600; min-width: 220px;"></span>
                                    </div>
                                    <div class="hino-select-row" style="display: flex; gap: 1rem; align-items: center;">
                                        <select name="hino-item" class="form-control hino-dropdown">
                                            <option value="">Selecione o 3º hino (opcional)...</option>
                                            ${hinos.map(h => `<option value="${h.id}">${h.titulo} (Tom: ${h.tom})</option>`).join("")}
                                        </select>
                                        <span class="hino-alerta" style="font-size: 0.85rem; font-weight: 600; min-width: 220px;"></span>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group full-width">
                                <label for="esc-obs">Observações do Culto (Ex: Santa Ceia, Ensaio Geral)</label>
                                <input type="text" id="esc-obs" placeholder="Ex: Culto especial de missões" class="form-control">
                            </div>
                            <div class="form-group full-width">
                                <button type="submit" class="btn btn-primary">Salvar Escala</button>
                            </div>
                        </form>
                    </div>
                ` : ``}

                <div class="escalas-list" style="margin-top: 2rem;">
                    <h3>Escalas Cadastradas</h3>
                    ${escalas.length === 0 ? `<p style="margin-top: 1rem; color: #718096;">Nenhuma escala cadastrada até o momento.</p>` :
                        escalas.map(esc => {
                            const dataFormatada = new Date(esc.dataDomingo + "T00:00:00").toLocaleDateString("pt-BR");
                            return `
                                <div class="card" style="margin-top: 1.5rem; border-left: 6px solid var(--secondary-color);">
                                    <div class="whatsapp-card" id="whatsapp-card-${esc.id}" style="background: #ffffff; padding: 1.8rem; border-radius: 10px; border: 1px solid #e2e8f0;">
                                        <div style="text-align: center; border-bottom: 2px solid #f7d6df; padding-bottom: 1rem; margin-bottom: 1.2rem;">
                                            <h3 style="color: var(--primary-color); font-size: 1.4rem; margin-bottom: 0.2rem;">🎵 ESCALA DO LOUVOR 🎵</h3>
                                            <p style="color: #64748b; font-size: 1rem; font-weight: 600;">📅 Domingo: ${dataFormatada}</p>
                                        </div>
                                        
                                        <div style="margin-bottom: 1rem;">
                                            <p style="font-size: 1.05rem; margin-bottom: 0.5rem;">🎤 <strong>Cantor(a) Principal:</strong> <span style="color: #b84a62; font-weight: 700;">${esc.cantorPrincipal}</span></p>
                                            <p style="font-size: 1.05rem; margin-bottom: 0.8rem;">👥 <strong>Backing Vocals:</strong> ${esc.backingVocals.length > 0 ? esc.backingVocals.join(", ") : "Nenhum"}</p>
                                        </div>

                                        <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px dashed #cbd5e0; margin-bottom: 1rem;">
                                            <p style="font-size: 1.05rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">🎶 Hinos do Culto:</p>
                                            <ul style="margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.4rem;">
                                                ${esc.hinos.map(h => `<li><strong>${h.titulo}</strong> — <span style="background: #f7d6df; padding: 0.1rem 0.4rem; border-radius: 4px; font-weight: bold;">Tom: ${h.tom}</span> ${h.versao ? `(${h.versao})` : ""}</li>`).join("")}
                                            </ul>
                                        </div>

                                        ${esc.observacoes ? `<p style="font-style: italic; color: #475569; margin-bottom: 1rem;">📌 <strong>Obs:</strong> ${esc.observacoes}</p>` : ""}
                                        
                                        <div style="text-align: center; margin-top: 1.5rem; padding-top: 0.8rem; border-top: 1px solid #e2e8f0; font-size: 0.85rem; color: #94a3b8;">
                                            Escala Grupo Musical • Gerado digitalmente
                                        </div>
                                    </div>

                                    <div style="display: flex; gap: 1rem; margin-top: 1.2rem; justify-content: flex-end; align-items: center;">
                                        <button class="btn btn-success btn-gerar-foto" data-id="${esc.id}">📷 Baixar Imagem para WhatsApp</button>
                                        ${isAdmin ? `<button class="btn btn-sm btn-danger btn-delete-escala" data-id="${esc.id}">Excluir</button>` : ""}
                                    </div>
                                </div>
                            `;
                        }).join("")
                    }
                </div>
            </div>
        `;
    },

    initListeners(onStateChange) {
        const hinoDropdowns = document.querySelectorAll(".hino-dropdown");
        hinoDropdowns.forEach(dropdown => {
            dropdown.addEventListener("change", async (e) => {
                const hinoId = e.target.value;
                const alertaSpan = e.target.parentElement.querySelector(".hino-alerta");
                if (!hinoId) {
                    alertaSpan.textContent = "";
                    alertaSpan.style.color = "inherit";
                    return;
                }

                const historico = await StorageService.verificarHistoricoHino(hinoId);
                if (historico) {
                    alertaSpan.textContent = `⚠️ Cantado há ${historico.semanasAtras} sem. (${new Date(historico.dataDomingo + "T00:00:00").toLocaleDateString("pt-BR")})`;
                    alertaSpan.style.color = "#c0392b";
                } else {
                    alertaSpan.textContent = `✅ Hino não cantado recentemente`;
                    alertaSpan.style.color = "#27ae60";
                }
            });
        });

        const form = document.getElementById("form-add-escala");
        if (form) {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const dataDomingo = document.getElementById("esc-data").value;
                const cantorPrincipal = document.getElementById("esc-principal").value;
                const observacoes = document.getElementById("esc-obs").value;

                const backingVocals = [];
                document.querySelectorAll("input[name=\"backing\"]:checked").forEach(cb => {
                    backingVocals.push(cb.value);
                });

                const hinosSelecionadosIds = [];
                document.querySelectorAll(".hino-dropdown").forEach(sel => {
                    if (sel.value) hinosSelecionadosIds.push(sel.value);
                });

                const todosHinos = await StorageService.getHinos();
                const hinosObj = hinosSelecionadosIds.map(id => {
                    const h = todosHinos.find(item => item.id === id);
                    return h ? { id: h.id, titulo: h.titulo, tom: h.tom, versao: h.versao } : null;
                }).filter(Boolean);

                await StorageService.saveEscala({
                    dataDomingo,
                    cantorPrincipal,
                    backingVocals,
                    hinos: hinosObj,
                    observacoes
                });

                alert("Escala criada com sucesso!");
                if (onStateChange) onStateChange();
            });
        }

        document.querySelectorAll(".btn-delete-escala").forEach(btn => {
            btn.addEventListener("click", async (e) => {
                const id = e.target.getAttribute("data-id");
                if (confirm("Deseja realmente excluir esta escala?")) {
                    await StorageService.deleteEscala(id);
                    if (onStateChange) onStateChange();
                }
            });
        });

        document.querySelectorAll(".btn-gerar-foto").forEach(btn => {
            btn.addEventListener("click", async (e) => {
                const id = e.target.getAttribute("data-id");
                const cardEl = document.getElementById(`whatsapp-card-${id}`);
                if (cardEl && window.html2canvas) {
                    const originalText = e.target.textContent;
                    e.target.textContent = "⏳ Gerando imagem...";
                    e.target.disabled = true;

                    try {
                        const canvas = await window.html2canvas(cardEl, { 
                            scale: 3,
                            useCORS: true,
                            backgroundColor: "#ffffff"
                        });
                        
                        const link = document.createElement("a");
                        link.download = `escala-louvor-${id}.png`;
                        link.href = canvas.toDataURL("image/png");
                        link.click();
                    } catch (err) {
                        console.error("Erro ao gerar imagem:", err);
                        alert("Erro ao gerar imagem da escala.");
                    } finally {
                        e.target.textContent = originalText;
                        e.target.disabled = false;
                    }
                } else {
                    alert("Biblioteca html2canvas não encontrada.");
                }
            });
        });
    }
};
