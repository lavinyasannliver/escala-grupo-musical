# Escala Grupo Musical

Aplicação web leve, responsiva e intuitiva projetada para automatizar e organizar a escala de vocalistas e hinos dos cultos dominicais.

---

## 🎯 Visão Geral
O sistema substitui o controle informal em papel e WhatsApp por um painel digital centralizado com:
* **Alertas de Histórico de Hinos**: Identifica quando um hino foi cantado recentemente.
* **Exportação em Imagem**: Gera um cartão formatado em PNG/JPEG para compartilhamento direto no WhatsApp.
* **Custo Zero**: Infraestrutura 100% gratuita (Hospedagem estática + Cloud Database Free Tier).

---

## 🏗️ Estrutura do Projeto
```text
escala-grupo-musical/
├── .ai/                    # Documentação e planejamento da IA (DNA, Backlog, Plan)
├── ia/                     # Manuais e guias do processo
├── src/                    # Código fonte da SPA (Frontend)
│   ├── assets/             # Estilos CSS e imagens/ícones
│   ├── components/         # Componentes de UI (Cadastros, Escalas, etc.)
│   ├── services/           # Conexão com Firebase/Supabase e lógicas de negócio
│   ├── app.js              # Ponto de entrada JavaScript
│   └── index.html          # Página principal da aplicação
├── package.json            # Configuração de ferramentas e scripts de desenvolvimento
└── README.md               # Documentação principal do projeto
```

---

## 🛠️ Tecnologias & Ferramentas
* **Linguagem**: JavaScript (ES6+ Vanilla), HTML5, CSS3.
* **Banco de Dados & Auth**: Firebase Firestore / Auth (Free Tier).
* **Utilitários**: `html2canvas` para renderização de imagens no navegador.
* **Qualidade & Lint**: ESLint, Prettier.
* **Servidor de Desenvolvimento**: `serve` (via npm).

---

## 🚀 Como Executar
1. Instale as dependências de desenvolvimento (opcional para linters/servidor local):
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento local:
   ```bash
   npm start
   ```
3. Abra o navegador em `http://localhost:3000/src`.

---

## 📄 Licença
Este projeto está licenciado sob a licença MIT.
