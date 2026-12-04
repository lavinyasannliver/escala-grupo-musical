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
                mainContent.innerHTML = `
                    <section class="card">
                        <h2>Bem-vindo ao Escala Grupo Musical</h2>
                        <p>Sistema leve e responsivo para organização de cultos, vocalistas e repertório de hinos.</p>
                        <hr style="margin: 1.5rem 0; border: 0; border-top: 1px solid #f7d6df;">
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <a href="#escalas" class="btn btn-primary" style="text-decoration:none;">Montar / Ver Escalas</a>
                            <a href="#cantores" class="btn btn-secondary" style="text-decoration:none;">Gerenciar Cantores</a>
                            <a href="#hinos" class="btn btn-secondary" style="text-decoration:none;">Repertório de Hinos</a>
                        </div>
                    </section>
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
