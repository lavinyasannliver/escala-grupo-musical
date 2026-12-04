// Roteador SPA e Controlador Principal da Aplicação Escala Grupo Musical
import { StorageService } from './services/storage.js';
import { AuthComponent } from './components/auth.js';
import { CantoresComponent } from './components/cantores.js';
import { HinosComponent } from './components/hinos.js';

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');

    const renderRoute = async () => {
        const hash = window.location.hash || '#home';
        
        // Atualiza aba ativa no menu
        document.querySelectorAll('nav#nav-menu a').forEach(link => {
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Renderiza conteúdo baseado na hash
        switch (hash) {
            case '#home':
                mainContent.innerHTML = `
                    <section class="card">
                        <h2>Bem-vindo ao Escala Grupo Musical</h2>
                        <p>Sistema leve e responsivo para organização de cultos, vocalistas e repertório de hinos.</p>
                        <hr style="margin: 1.5rem 0; border: 0; border-top: 1px solid #ddd;">
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <a href="#cantores" class="btn btn-primary" style="text-decoration:none;">Gerenciar Cantores</a>
                            <a href="#hinos" class="btn btn-primary" style="text-decoration:none;">Ver Repertório de Hinos</a>
                            <a href="#admin" class="btn btn-secondary" style="text-decoration:none;">Área Administrativa</a>
                        </div>
                    </section>
                `;
                break;

            case '#cantores':
                mainContent.innerHTML = await CantoresComponent.render();
                CantoresComponent.initListeners(renderRoute);
                break;

            case '#hinos':
                mainContent.innerHTML = await HinosComponent.render();
                HinosComponent.initListeners(renderRoute);
                break;

            case '#admin':
                mainContent.innerHTML = AuthComponent.render();
                AuthComponent.initListeners(renderRoute);
                break;

            case '#escalas':
                mainContent.innerHTML = `
                    <section class="card">
                        <h2>Escalas de Culto</h2>
                        <p>O montador de escalas inteligente está sendo preparado para a próxima Sprint (Sprint 2).</p>
                        <p>Acesse <a href="#cantores">Cantores</a> e <a href="#hinos">Hinos</a> para cadastrar sua base de dados antecipadamente.</p>
                    </section>
                `;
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

    window.addEventListener('hashchange', renderRoute);
    renderRoute();
});
