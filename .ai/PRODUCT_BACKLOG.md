# PRODUCT BACKLOG — ESCALA GRUPO MUSICAL

## EPIC 1 — GESTÃO DE ENTIDADES BASE (CADASTROS)
Epic focado no cadastro prévio de integrantes do louvor e hinos com suas respectivas características.

### Feature 1.1 — Cadastro e Manutenção de Cantores
* **US-01: Cadastrar Cantor(a)**
  * *Como* Líder ou Assistente,
  * *Quero* cadastrar o nome de um integrante do grupo musical,
  * *Para que* ele fique disponível na lista de seleção ao montar as escalas.
  * **Critérios de Aceite:**
    * Nome não pode ser vazio.
    * Deve ser listado em ordem alfabética.
    * Deve permitir exclusão ou desativação.

### Feature 1.2 — Cadastro e Manutenção de Hinos
* **US-02: Cadastrar Hino com Detalhes**
  * *Como* Líder ou Assistente,
  * *Quero* cadastrar um hino informando Título, Tom, Versão e observações/link,
  * *Para que* toda a equipe tenha acesso aos detalhes técnicos da execução da música.
  * **Critérios de Aceite:**
    * Campos: Título (obrigatório), Tom (ex: C, G, Dm), Versão (ex: Fernandinho, Harpa), Link de Referência (opcional).
    * Deve ser possível pesquisar/filtrar hinos por nome.

---

## EPIC 2 — MONTAGEM E HISTÓRICO DE ESCALAS
Epic focado na criação das escalas de domingo, seleção de vocalistas e hinos com alerta de repetição.

### Feature 2.1 — Montador de Escala de Domingo
* **US-03: Criar Nova Escala de Domingo**
  * *Como* Líder ou Assistente,
  * *Quero* selecionar uma data de domingo, 1 cantor principal, até 3 (ou mais) backing vocals e os hinos do dia,
  * *Para que* a escala daquela semana esteja salva e pronta.
  * **Critérios de Aceite:**
    * Seleção fácil via dropdowns/selects dos cantores e hinos já cadastrados.
    * Permitir adicionar observações do domingo (ex: "Culto de Santa Ceia").

### Feature 2.2 — Alerta Inteligente de Repetição de Hinos
* **US-04: Alerta de Histórico de Execução de Hinos**
  * *Como* Líder ou Assistente montando a escala,
  * *Quero* ver quando um hino selecionado foi cantado pela última vez nos últimos domingos,
  * *Para que* eu evite repetir as mesmas músicas em domingos seguidos.
  * **Critérios de Aceite:**
    * Ao selecionar um hino na escala, o sistema exibe uma tag ou aviso: ex: *"Cantado há 2 semanas (17/11)"*.
    * O aviso é apenas informativo (não bloqueia a gravação).

---

## EPIC 3 — VISUALIZAÇÃO PÚBLICA E EXPORTAÇÃO (FOTO / WHATSAPP)
Epic focado no consumo da escala pelos integrantes e compartilhamento facilitado.

### Feature 3.1 — Visualização Responsiva da Escala
* **US-05: Visualizar Escala no Celular**
  * *Como* integrante do grupo musical,
  * *Quero* abrir o link do site e ver a escala do próximo domingo de forma clara,
  * *Para que* eu saiba quando vou cantar e quais hinos ensaiar.
  * **Critérios de Aceite:**
    * Layout Mobile-First elegante e legível.
    * Exibe a data, cantor principal, backing vocals, hinos com tom e versão.

### Feature 3.2 — Exportação de Cartão em Imagem (Foto)
* **US-06: Gerar Imagem da Escala para WhatsApp**
  * *Como* Líder ou Assistente,
  * *Quero* clicar num botão "Baixar Imagem da Escala",
  * *Para que* um arquivo de imagem (PNG/JPG) seja gerado no meu celular/computador pronto para ser enviado no grupo do WhatsApp.
  * **Critérios de Aceite:**
    * Imagem estilizada com boa resolução, título da igreja/grupo, data e nomes organizados.
    * Suporte a compartilhamento direto no celular (Web Share API) ou download direto do arquivo.

---

## EPIC 4 — AUTENTICAÇÃO E CONTROLE DE ACESSO
Epic focado no isolamento de privilégios de edição.

### Feature 4.1 — Autenticação do Líder e Assistente
* **US-07: Login Administrativo**
  * *Como* Líder ou Assistente,
  * *Quero* fazer login com credenciais simples (e-mail/senha ou PIN),
  * *Para que* apenas eu possa editar, criar ou deletar dados, enquanto os demais membros apenas visualizam.
  * **Critérios de Aceite:**
    * Botão sutil de "Área do Líder".
    * Bloqueio dos botões de criação/edição/exclusão quando não autenticado.
