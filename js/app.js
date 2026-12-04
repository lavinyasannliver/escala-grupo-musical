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
                    <section class="home-hero">
                        <div class="hero-copy">
                            <span class="eyebrow">ORGANIZAÇÃO • MÚSICA • COMUNIDADE</span>
                            <h2>Uma equipe em harmonia começa com uma boa organização.</h2>
                            <p>Organize as escalas dos cultos, acompanhe os vocalistas e mantenha o repertório de hinos sempre à mão.</p>
                            <a href="#escalas" class="btn btn-primary hero-cta">Acessar escalas <span aria-hidden="true">→</span></a>
                        </div>
                        <div class="hero-art" aria-hidden="true">
                            <div class="music-orbit orbit-one"></div>
                            <div class="music-orbit orbit-two"></div>
                            <div class="music-note">♪</div>
                            <span class="art-caption">Servir com excelência</span>
                        </div>
                    </section>

                    <section class="home-section" aria-labelledby="quick-access-title">
                        <div class="section-heading">
                            <span class="eyebrow">SEU ESPAÇO DE ORGANIZAÇÃO</span>
                            <h2 id="quick-access-title">O que você deseja fazer?</h2>
                            <p>Acesse rapidamente as principais áreas do sistema.</p>
                        </div>
                        <div class="quick-grid">
                            <a class="quick-card quick-card-featured" href="#escalas">
                                <span class="quick-icon" aria-hidden="true">♫</span>
                                <span class="quick-card-title">Escalas</span>
                                <span class="quick-card-description">Monte, consulte e organize as equipes dos cultos.</span>
                                <span class="quick-card-link">Acessar área <span aria-hidden="true">→</span></span>
                            </a>
                            <a class="quick-card" href="#cantores">
                                <span class="quick-icon" aria-hidden="true">♬</span>
                                <span class="quick-card-title">Cantores</span>
                                <span class="quick-card-description">Gerencie os participantes da equipe musical.</span>
                                <span class="quick-card-link">Acessar área <span aria-hidden="true">→</span></span>
                            </a>
                            <a class="quick-card" href="#hinos">
                                <span class="quick-icon" aria-hidden="true">♪</span>
                                <span class="quick-card-title">Repertório de hinos</span>
                                <span class="quick-card-description">Consulte e mantenha os hinos organizados.</span>
                                <span class="quick-card-link">Acessar área <span aria-hidden="true">→</span></span>
                            </a>
                            <a class="quick-card" href="#admin">
                                <span class="quick-icon" aria-hidden="true">⌘</span>
                                <span class="quick-card-title">Área administrativa</span>
                                <span class="quick-card-description">Acesse as ferramentas de gerenciamento.</span>
                                <span class="quick-card-link">Acessar área <span aria-hidden="true">→</span></span>
                            </a>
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
