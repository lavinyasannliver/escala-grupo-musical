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
                    <section class="card" style="text-align: center; background: linear-gradient(135deg, #1a365d 0%, #2c4c7c 100%); color: white; padding: 2.5rem 1.5rem;">
                        <h2 style="color: #ffffff; font-size: 1.8rem; margin-bottom: 0.5rem;">🎵 Escala do Grupo Musical 🎵</h2>
                        <p style="color: #f7d6df; font-size: 1.05rem; margin-bottom: 1.5rem;">Acompanhe os cultos, vocalistas e hinos da semana de forma rápida e prática.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                            <a href="#escalas" class="btn btn-primary" style="background-color: #b84a62; text-decoration: none;">Ver Todas as Escalas</a>
                            <a href="#hinos" class="btn btn-secondary" style="background-color: rgba(255,255,255,0.2); color: white; text-decoration: none;">Consultar Repertório</a>
                        </div>
                    </section>

                    <section class="card" style="margin-top: 2rem;">
                        <h3 style="color: var(--primary-color); font-size: 1.3rem; margin-bottom: 1rem; text-align: center;">⭐ Próxima Escala em Destaque</h3>
                        ${!escalaDestaque ? `
                            <div style="text-align: center; padding: 2rem; color: #718096;">
                                <p>Nenhuma escala cadastrada para o próximo culto ainda.</p>
                                <p style="font-size: 0.9rem; margin-top: 0.5rem;">O líder responsável atualizará em breve.</p>
                            </div>
                        ` : `
                            <div>
                                ${EscalasComponent.renderCardHtml(escalaDestaque)}
                            </div>
                        `}
                    </section>
                `;
                if (escalaDestaque) {
                    EscalasComponent.initListeners(renderRoute);
                }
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
