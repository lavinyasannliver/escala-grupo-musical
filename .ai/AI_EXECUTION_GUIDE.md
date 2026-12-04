# AI EXECUTION GUIDE — ESCALA GRUPO MUSICAL

Este guia estabelece os padrões técnicos, regras invioláveis e procedimentos de validação para qualquer assistente de IA operando no repositório **Escala Grupo Musical**.

---

## 1. REGRAS ARQUITETURAIS INVIOLÁVEIS
* **Custo Zero Permanência**: Nunca introduzir serviços pagos, bibliotecas pagas ou APIs comerciais com cobrança por uso.
* **Complexidade Mínima**: Manter o código-fonte leve em HTML, CSS puro e JavaScript ES6+. Não introduzir frameworks pesados (como React, Angular ou Next.js) sem autorização expressa do usuário.
* **Segurança de Dados**: Leitura pública liberada (`allow read: if true;`), mas edições e exclusões restritas obrigatoriamente a usuários logados no Firebase (`allow write: if request.auth != null;`).

---

## 2. PROCESSO DE IMPLEMENTAÇÃO
1. **Verificação de Contexto**: Antes de alterar arquivos, leia os artefatos de memória em `.ai/`.
2. **Modularização em JavaScript**:
   * Separar a lógica de dados (`services/firebase.js`), manipulação de UI (`ui/render.js`) e regras de negócio (`app.js`).
3. **Padrão de Código**:
   * Usar convenções modernas do ES6+ (`const`/`let`, arrow functions, `async`/`await`).
   * Adicionar comentários pontuais e claros apenas onde a lógica exigir esclarecimento.
   * Usar CSS Variables em `:root` para cores e temas da aplicação.

---

## 3. PROCESSO DE TESTES E VALIDAÇÃO
1. **Validação de Sintaxe e Compilação**:
   * Garantir que não existam erros no console do navegador (`console.error`).
2. **Validação Responsiva**:
   * Testar a renderização em telas de 320px (celulares pequenos) até 1920px (desktops).
3. **Validação do Gerador de Imagem**:
   * Garantir que o `html2canvas` renderize textos limpos sem cortar elementos nas bordas da imagem gerada.

---

## 4. CHECKLIST DE CONCLUSÃO DE TAREFAS
Antes de dar qualquer funcionalidade ou Sprint por encerrada:
- [ ] O código cumpre todos os critérios de aceite da User Story.
- [ ] Nenhuma dependência paga foi adicionada.
- [ ] A aplicação abre perfeitamente em dispositivos móveis.
- [ ] Os dados sincronizam no banco cloud sem erros de permissão.
- [ ] Os artefatos na pasta `.ai/` foram atualizados se houver mudança de escopo.
