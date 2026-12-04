import { StorageService } from '../services/storage.js';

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
                                    ${cantores.map(c => `<option value="${c.nome}">${c.nome}</option>`).join('')}
                                </select>
                            </div>
                            <div class="form-group full-width">
                                <label>Backing Vocals (Selecione atÃ© 3 ou mais)</label>
                                <div class="checkbox-group" style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.5rem;">
                                    ${cantores.map(c => `
                                        <label style="font-weight: normal; display: flex; align-items: center; gap: 0.3rem;">
                                            <input type="checkbox" name="backing" value="${c.nome}"> ${c.nome}
                                        </label>
                                    `).join('')}
                                </div>
                            </div>
                            <div class="form-group full-width">
                                <label>Hinos do Culto (Selecione atÃ© 3 hinos)</label>
                                <div id="hinos-container" style="display: flex; flex-direction: column; gap: 0.8rem; margin-top: 0.5rem;">
                                    <div class="hino-select-row" style="display: flex; gap: 1rem; align-items: center;">
                                        <select name="hino-item" class="form-control hino-dropdown" required>
                                            <option value="">Selecione um hino...</option>
                                            ${hinos.map(h => `<option value="${h.id}">${h.titulo} (Tom: ${h.tom})</option>`).join('')}
                                        </select>
                                        <span class="hino-alerta" style="font-size: 0.85rem; font-weight: 600; min-width: 220px;"></span>
                                    </div>
                                    <div class="hino-select-row" style="display: flex; gap: 1rem; align-items: center;">
                                        <select name="hino-item" class="form-control hino-dropdown">
                                            <option value="">Selecione o 2Âº hino (opcional)...</option>
                                            ${hinos.map(h => `<option value="${h.id}">${h.titulo} (Tom: ${h.tom})</option>`).join('')}
                                        </select>
                                        <span class="hino-alerta" style="font-size: 0.85rem; font-weight: 600; min-width: 220px;"></span>
                                    </div>
                                    <div class="hino-select-row" style="display: flex; gap: 1rem; align-items: center;">
                                        <select name="hino-item" class="form-control hino-dropdown">
                                            <option value="">Selecione o 3Âº hino (opcional)...</option>
                                            ${hinos.map(h => `<option value="${h.id}">${h.titulo} (Tom: ${h.tom})</option>`).join('')}
                                        </select>
                                        <span class="hino-alerta" style="font-size: 0.85rem; font-weight: 600; min-width: 220px;"></span>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group full-width">
                                <label for="esc-obs">ObservaÃ§Ãµes do Culto (Ex: Santa Ceia, Ensaio Geral)</label>
                                <input type="text" id="esc-obs" placeholder="Ex: Culto especial de missÃµes" class="form-control">
                            </div>
                            <div class="form-group full-width">
                                <button type="submit" class="btn btn-primary">Salvar Escala</button>
                            </div>
                        </form>
                    </div>
                ` : `
                    <p class="info-notice">ðŸ”’ FaÃ§a login na <strong>Ãrea Admin</strong> para montar e gerenciar escalas.</p>
                `}

                <div class="escalas-list" style="margin-top: 2rem;">
                    <h3>Escalas Cadastradas</h3>
                    ${escalas.length === 0 ? `<p style="margin-top: 1rem; color: #718096;">Nenhuma escala cadastrada atÃ© o momento.</p>` :
                        escalas.map(esc => {
                            const dataFormatada = new Date(esc.dataDomingo + 'T00:00:00').toLocaleDateString('pt-BR');
                            return `
                                <div class="card escala-item" id="escala-${esc.id}" style="margin-top: 1rem; border-left: 5px solid var(--secondary-color);">
                                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
                                        <h4 style="color: var(--primary-color); font-size: 1.2rem;">ðŸ“… Domingo: ${dataFormatada}</h4>
                                        ${isAdmin ? `<button class="btn btn-sm btn-danger btn-delete-escala" data-id="${esc.id}">Excluir Escala</button>` : ''}
                                    </div>
                                    <p style="margin-top: 0.5rem;"><strong>Cantor(a) Principal:</strong> ${esc.cantorPrincipal}</p>
                                    <p><strong>Backing Vocals:</strong> ${esc.backingVocals.length > 0 ? esc.backingVocals.join(', ') : 'Nenhum'}</p>
                                    <p><strong>Hinos:</strong></p>
                                    <ul style="margin-left: 1.5rem; margin-bottom: 0.5rem;">
                                        ${esc.hinos.map(h => `<li><strong>${h.titulo}</strong> (Tom: ${h.tom} - VersÃ£o: ${h.versao || 'Geral'})</li>`).join('')}
                                    </ul>
                                    ${esc.observacoes ? `<p><strong>Obs:</strong> ${esc.observacoes}</p>` : ''}
                                    <div style="margin-top: 1rem;">
                                        <button class="btn btn-sm btn-success btn-gerar-foto" data-id="${esc.id}">ðŸ“· Gerar Foto para WhatsApp</button>
                                    </div>
                                </div>
                            `;
                        }).join('')
                    }
                </div>
            </div>
        `;
    },

    initListeners(onStateChange) {
        // Alerta inteligente ao selecionar hinos (US-04)
        const hinoDropdowns = document.querySelectorAll('.hino-dropdown');
        hinoDropdowns.forEach(dropdown => {
            dropdown.addEventListener('change', async (e) => {
                const hinoId = e.target.value;
                const alertaSpan = e.target.parentElement.querySelector('.hino-alerta');
                if (!hinoId) {
                    alertaSpan.textContent = '';
                    alertaSpan.style.color = 'inherit';
                    return;
                }

                const historico = await StorageService.verificarHistoricoHino(hinoId);
                if (historico) {
                    alertaSpan.textContent = `âš ï¸ Cantado hÃ¡ ${historico.semanasAtras} sem. (${new Date(historico.dataDomingo + 'T00:00:00').toLocaleDateString('pt-BR')})`;
                    alertaSpan.style.color = '#c0392b';
                } else {
                    alertaSpan.textContent = `âœ… Hino nÃ£o cantado recentemente`;
                    alertaSpan.style.color = '#27ae60';
                }
            });
        });

        // FormulÃ¡rio de salvar escala
        const form = document.getElementById('form-add-escala');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const dataDomingo = document.getElementById('esc-data').value;
                const cantorPrincipal = document.getElementById('esc-principal').value;
                const observacoes = document.getElementById('esc-obs').value;

                const backingVocals = [];
                document.querySelectorAll('input[name="backing"]:checked').forEach(cb => {
                    backingVocals.push(cb.value);
                });

                const hinosSelecionadosIds = [];
                document.querySelectorAll('.hino-dropdown').forEach(sel => {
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

                alert('Escala criada com sucesso!');
                if (onStateChange) onStateChange();
            });
        }

        // Excluir escala
        document.querySelectorAll('.btn-delete-escala').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                if (confirm('Deseja realmente excluir esta escala?')) {
                    await StorageService.deleteEscala(id);
                    if (onStateChange) onStateChange();
                }
            });
        });

        // GeraÃ§Ã£o de imagem da escala (Sprint 3 / IntegraÃ§Ã£o html2canvas prÃ©via)
        document.querySelectorAll('.btn-gerar-foto').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                const cardEl = document.getElementById(`escala-${id}`);
                if (cardEl && window.html2canvas) {
                    alert('Gerando imagem da escala para compartilhamento... Aguarde um instante.');
                    try {
                        const canvas = await window.html2canvas(cardEl, { scale: 2 });
                        const link = document.createElement('a');
                        link.download = `escala-louvor.png`;
                        link.href = canvas.toDataURL('image/png');
                        link.click();
                    } catch (err) {
                        console.error('Erro ao gerar imagem:', err);
                        alert('Erro ao gerar imagem da escala.');
                    }
                } else {
                    alert('Biblioteca html2canvas nÃ£o carregada ou elemento nÃ£o encontrado.');
                }
            });
        });
    }
};



