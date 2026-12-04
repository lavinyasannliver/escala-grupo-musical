// Roteador SPA e Controlador Principal da Aplicação Escala Grupo Musical
import { StorageService } from "./services/storage.js";
import { AuthComponent } from "./components/auth.js";
import { CantoresComponent } from "./components/cantores.js";
import { HinosComponent } from "./components/hinos.js";
import { EscalasComponent } from "./components/escalas.js";

document.addEventListener("DOMContentLoaded", () => {
    const mainContent = document.getElementById("main-content");

    const renderRoute = async () => {
        const hash = window.location.hash || "#home";
        
        document.querySelectorAll("nav#nav-menu a").forEach(link => {
            if (link.getAttribute("href") === hash) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

        switch (hash) {
            case "#home":
                const escalas = await StorageService.getEscalas();
                const escalaDestaque = escalas.length > 0 ? escalas[0] : null;

                mainContent.innerHTML = `
                    <div style="margin-bottom: 1.5rem; text-align: center;">
                        <h2 style="color: var(--primary-color); font-size: 1.5rem; font-weight: 700; margin-bottom: 0.3rem;">Escala da Semana </h2>
                        <p style="color: #64748b; font-size: 0.95rem;">Confira abaixo os vocalistas e hinos escalados para o culto.</p>
                    </div>

                    ${!escalaDestaque ? `
                        <section class="card" style="text-align: center; padding: 2.5rem 1rem;">
                            <p style="font-size: 1.05rem; color: #4a5568; margin-bottom: 0.5rem;">Nenhuma escala cadastrada no momento.</p>
                            <p style="font-size: 0.85rem; color: #718096;">O líder atualizará em breve.</p>
                        </section>
                    ` : `
                        <div>
                            ${EscalasComponent.renderCardHtml(escalaDestaque)}
                        </div>
                    `}

                    <div style="margin-top: 2rem; display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                        <a href="#escalas" class="btn btn-primary" style="text-decoration: none;">Ver Histórico de Escalas</a>
                        <a href="#hinos" class="btn btn-secondary" style="text-decoration: none;">Consultar Repertório</a>
                    </div>
                `;
                break;

            case "#escalas":
                mainContent.innerHTML = await EscalasComponent.render();
                EscalasComponent.initListeners(renderRoute);
                break;

            case "#cantores":
                mainContent.innerHTML = await CantoresComponent.render();
                CantoresComponent.initListeners(renderRoute);
                break;

            case "#hinos":
                mainContent.innerHTML = await HinosComponent.render();
                HinosComponent.initListeners(renderRoute);
                break;

            case "#admin":
                mainContent.innerHTML = AuthComponent.render();
                AuthComponent.initListeners(renderRoute);
                break;

            default:
                mainContent.innerHTML = `
                    <section class="card">
                        <h2>Página não encontrada</h2>
                        <p>A rota solicitada não existe. <a href="#home">Voltar ao início</a>.</p>
                    </section>
                `;
                break;
        }
    };

    window.addEventListener("hashchange", renderRoute);
    renderRoute();
});



