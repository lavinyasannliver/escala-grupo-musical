# PROJECT DNA — ESCALA GRUPO MUSICAL

## 1. VISÃO DO PROJETO
O **Escala Grupo Musical** é uma aplicação web leve, responsiva e intuitiva projetada para automatizar e organizar a escala de vocalistas e hinos dos cultos de domingo em igrejas localizadas. O sistema substitui o controle informal em papel e WhatsApp por um painel digital centralizado com alerta de histórico de hinos, exportação de cartão em imagem formatada para compartilhamento em redes sociais e sincronização em nuvem 100% gratuita.

## 2. OBJETIVOS DE NEGÓCIO
* **Eliminar Esquecimentos**: Prover acesso público online e exportação direta em imagem (foto) para rápida distribuição via WhatsApp.
* **Reduzir Repetição Desnecessária de Hinos**: Apresentar alertas/indicadores visuais sobre quando um hino foi cantado recentemente.
* **Facilidade Operacional**: Permitir que o líder e seu assistente cadastrem cantores, hinos com detalhes completos (tom, versão, observações) e montem escalas em poucos cliques.

## 3. DRIVERS ARQUITETURAIS
1. **Custo Zero Inviolável (Infraestrutura R$ 0,00)**: O projeto deve rodar integralmente dentro de camadas gratuitas permanentes (Free Tiers).
2. **Simplicidade e Baixa Complexidade**: Interface focada no uso via dispositivo móvel (Mobile-First) sem dependências pesadas de build ou infraestruturas complexas.
3. **Segurança de Acesso Simplificada**: Separação clara entre o perfil público (leitura) e o perfil administrativo (Líder + Assistente) via controle de acesso seguro e simplificado.
4. **Resiliência e Desempenho**: Carregamento instantâneo em conexões 3G/4G com suporte a renderização local de imagens.

## 4. RESTRIÇÕES INVIOLÁVEIS
* **Linguagens e Tecnologias Base**: HTML5, CSS3, JavaScript (ES6+).
* **Custo Operacional**: Zero taxa mensal de hospedagem ou banco de dados.
* **Compatibilidade**: Total suporte a navegadores móveis (Safari iOS e Chrome Android).

## 5. DECISÕES POR DIMENSÃO

| Dimensão | Decisão Arquitetural | Justificativa |
|---|---|---|
| **Escopo & Propósito** | Web Application SPA (Single Page Application) | Entrega instantânea, sem instalação em loja de aplicativos. |
| **Domínio de Negócio** | Entidades: Cantores, Hinos, Escalas | Modelo de dados direto focado exclusivamente na dor relatada. |
| **Restrições Não Negociáveis**| Custo 100% gratuito (Firebase/Supabase Free Tier + GitHub Pages/Netlify) | Atende à restrição financeira inviolável definida pelo cliente. |
| **Atores e Segurança** | Perfil Visitante (Leitura Pública) / Perfil Admin (Senha/PIN de Autenticação) | Protege a escala contra edições não autorizadas mantendo a facilidade de visualização. |
| **Experiência de Uso** | UI Responsiva + Botão "Gerar Foto da Escala" (HTML5 Canvas/html2canvas) | Facilita a postagem e leitura nos grupos de WhatsApp. |
| **Dados** | Coleções: `cantores`, `hinos`, `escalas` | Estrutura de dados documental flexível e rápida. |
| **Conectividade & Resiliência** | Cache Local / Offline First fallback (LocalStorage) + Cloud Sync | Garante que o líder consiga consultar/gerar imagem mesmo em sinal fraco. |

## 6. ARQUITETURA LÓGICA
* **Camada de Apresentação (Frontend)**: SPA em HTML5, CSS (CSS Variables + Flexbox/Grid) e JS Nativo (ou Vanilla JS modular).
* **Camada de Componentes da UI**:
  * `View Escala Pública`: Renderiza a escala ativa do próximo domingo e domingos futuros.
  * `Gerador de Imagem`: Converte a div da escala em imagem PNG/JPEG de alta qualidade para download/compartilhamento.
  * `Painel Admin / Modais de Cadastro`: Formulários para Cantores, Hinos (com Tom, Versão, Link) e Montador de Escala.
  * `Motor de Alerta de Histórico`: Consulta a tabela de escalas passadas e destaca hinos cantados nos últimos 30-60 dias.
* **Camada de Serviços / API Client**: Módulo JS responsável pela integração com o banco em nuvem (Firebase/Supabase Client).

## 7. ARQUITETURA FÍSICA
* **Hospedagem Estática**: GitHub Pages ou Netlify Free Tier (Distribuição via CDN global gratuita).
* **Banco de Dados & Autenticação Cloud**: Firebase Realtime Database / Firestore Free Tier (até 1GB de dados e 50k leituras/dia, infinitamente superior ao necessário).
* **Processamento no Cliente**: A renderização da imagem da escala é processada inteiramente no navegador do usuário (Client-side rendering com HTML Canvas).

## 8. STACK TECNOLÓGICA
* **Linguagem**: JavaScript (ES6+ Vanilla).
* **Estilização**: CSS3 customizado (Sem frameworks pesados para garantir velocidade extrema).
* **Banco de Dados & Auth**: Firebase Firestore + Firebase Auth (Email/Senha ou PIN de Administrador).
* **Utilitários**: `html2canvas` (lib leve via CDN para conversão de elemento HTML em Imagem).
* **Hospedagem**: GitHub Pages / Netlify.

## 9. ESTRATÉGIA DE SEGURANÇA
* Regras de segurança no banco Firestore:
  * Leitura (`read`): Liberada para todos os usuários (`allow read: if true;`).
  * Escrita (`write`): Restrita estritamente a usuários autenticados como Admin (`allow write: if request.auth != null;`).
* Autenticação simples para Líder e Assistente com gerenciamento de sessão persistente.

## 10. ESTRATÉGIA DE DADOS
* **Coleção `cantores`**: `{ id, nome, ativo, dataCadastro }`
* **Coleção `hinos`**: `{ id, titulo, tom, versao, linkReferencia, observacoes, dataCadastro }`
* **Coleção `escalas`**: `{ id, dataDomingo, cantorPrincipalId, backingIds: [], hinoIds: [], observacoes, criadaEm, criadaPor }`

## 11. ESTRATÉGIA OPERACIONAL & OBSERVABILIDADE
* Tratamento de erros gracioso no frontend com alertas informativos amigáveis (Toasts).
* Fallback automático para `localStorage` em caso de instabilidade na conexão de rede.

## 12. RISCOS E MITIGAÇÕES

| Risco | Severidade | Mitigação |
|---|---|---|
| Perda de sinal de internet no momento do culto | Média | O aplicativo mantém em cache no navegador a última escala baixada. |
| Incompatibilidade de renderização da imagem em celulares antigos | Baixa | Utilização de canvas nativo / `html2canvas` com fallback para texto formatado de cópia rápida. |
| Alteração não autorizada de dados | Alta | Autenticação Firebase com regras rígidas de segurança de escrita no banco. |

## 13. TRADE-OFFS ACEITOS
* **Vanilla JS em vez de Framework Completo (React/Vue)**: Aceitou-se menor ecossistema de componentes prontos em troca de zero necessidade de build complexo, tamanho mínimo do pacote (<100KB) e manutenção simplificada.
* **Alerta Visual em vez de Bloqueio Rígido de Hinos**: Aceitou-se permitir a repetição de hinos se o líder assim desejar, exibindo apenas um aviso informativo sobre a data da última execução.
