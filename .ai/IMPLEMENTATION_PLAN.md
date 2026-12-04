# IMPLEMENTATION PLAN — ESCALA GRUPO MUSICAL

## ROADMAP DE EXECUÇÃO INCREMENTAL

O projeto será desenvolvido em 3 Sprints focadas em entregar valor contínuo e testável a cada fase.

```
+-----------------------------------------------------------------------+
| SPRINT 1: Scaffolding, UI Base, Autenticação e Cadastros (Cantores/Hinos) |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| SPRINT 2: Montador de Escala, Histórico de Hinos e Alerta de Repetição  |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| SPRINT 3: Exportação em Imagem (Foto), Polimento Mobile & Deploy Free |
+-----------------------------------------------------------------------+
```

---

## SPRINT 1 — ESTRUTURA BASE, AUTENTICAÇÃO E CADASTROS
**Objetivo**: Criar a estrutura do projeto web, conectar com o Firebase (gratuito), implementar a autenticação simples e permitir o cadastro de Cantores e Hinos com seus detalhes.

* **Tarefas de Engenharia**:
  1. Configuração da estrutura SPA (`index.html`, `styles.css`, `app.js`, `firebase-config.js`).
  2. Implementação do sistema de autenticação (Login do Líder/Assistente).
  3. Desenvolvimento da interface e CRUD de **Cantores** (Nomes).
  4. Desenvolvimento da interface e CRUD de **Hinos** (Título, Tom, Versão, Link).
  5. Testes funcionais das regras de persistência.

---

## SPRINT 2 — MONTAGEM DE ESCALA E HISTÓRICO INTELIGENTE
**Objetivo**: Implementar o montador de escalas de domingo (1 principal, ~3 backings, ~3 hinos) e o motor de alertas visuais de histórico de hinos.

* **Tarefas de Engenharia**:
  1. Criação da tela de montagem de escala com seletores dinâmicos de data, cantores e hinos.
  2. Implementação da consulta de histórico ao banco de dados.
  3. Desenvolvimento do indicador visual de "Última vez que este hino foi cantado" ao selecionar cada música.
  4. Salvamento da escala finalizada com status ativo/futuro.

---

## SPRINT 3 — EXPORTAÇÃO DE FOTO, POLIMENTO E DEPLOY
**Objetivo**: Adicionar a funcionalidade de gerar imagem/foto estilizada para compartilhamento via WhatsApp, ajustar a responsividade mobile e publicar o site gratuitamente.

* **Tarefas de Engenharia**:
  1. Integração da biblioteca `html2canvas` para renderização da div da escala em imagem PNG/JPG.
  2. Criação do botão "Baixar Imagem da Escala" / "Compartilhar Imagem".
  3. Ajustes finos de UX/UI Mobile-First para todos os tamanhos de tela.
  4. Publicação da aplicação no GitHub Pages / Netlify.
