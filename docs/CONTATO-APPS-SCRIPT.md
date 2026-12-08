# Formulário de contato — publicar o Google Apps Script

Passo a passo para ligar o formulário da janela **Contato** a uma planilha do Google com aviso por e-mail (ID-02 = A, §5.4 da especificação). Tempo estimado: 10 minutos. Enquanto a URL não for configurada, o site mostra só os canais diretos (e-mail, LinkedIn, GitHub), sem o formulário.

## 1. Criar a planilha

1. Acesse [sheets.google.com](https://sheets.google.com) com a conta Google que vai **guardar as mensagens**.
2. Crie uma planilha em branco com o nome **Contato do portfólio**.
3. Não precisa criar colunas: o script cria a aba **Mensagens** com o cabeçalho na primeira mensagem.

> A planilha é privada: só a sua conta tem acesso. Não compartilhe o link dela.

## 2. Colar o script

1. Na planilha: **Extensões → Apps Script**.
2. Apague o conteúdo do arquivo `Código.gs` e cole **todo** o conteúdo de [`docs/apps-script/Codigo.gs`](apps-script/Codigo.gs).
3. Confira a constante `NOTIFICATION_EMAIL` no topo: é o endereço que recebe o aviso (`cjramos96@protonmail.com`).
4. Salve (ícone de disquete ou `Ctrl+S`) e dê um nome ao projeto, por exemplo **VaporOS Contato**.

## 3. Autorizar e testar

1. Na barra superior do editor, escolha a função **`authorizeAndTest`** e clique em **Executar ▶**.
2. O Google pede autorização: **Revisar permissões** → escolha sua conta → *"O Google não verificou este app"* → **Avançado** → **Acessar VaporOS Contato (não seguro)** → **Permitir**.
   - O aviso aparece porque o script é seu e não passou por revisão do Google; é esperado. As permissões pedidas são: editar esta planilha e enviar e-mail em seu nome.
3. Confira:
   - a aba **Mensagens** com uma linha "Teste do script";
   - um e-mail "[Portfólio] Teste de configuração" em `cjramos96@protonmail.com` (veja também o spam).
4. Apague a linha de teste da planilha (mantenha o cabeçalho).

## 4. Publicar como aplicativo da Web

1. No editor: **Implantar → Nova implantação**.
2. Em *Selecionar tipo* (engrenagem), escolha **Aplicativo da Web**.
3. Preencha:
   - **Descrição:** `Formulário do portfólio`
   - **Executar como:** **Eu** (sua conta)
   - **Quem pode acessar:** **Qualquer pessoa**
4. **Implantar** e copie a **URL do app da Web** (termina em `/exec`).

> "Qualquer pessoa" é necessário para visitantes sem conta Google conseguirem enviar. O script só aceita mensagens válidas e não devolve nada da planilha.

## 5. Configurar o site

1. No repositório, abra o arquivo `.env.production` e cole a URL:

   ```
   VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/SEU_ID/exec
   ```

2. Faça o commit e o `push`. O GitHub Actions publica o site com o formulário ativo.
3. Para testar localmente com `npm run dev`, crie `.env.development.local` (ignorado pelo Git) com a mesma linha.

A URL **não é segredo**: ela fica visível no código do site publicado. A proteção está no próprio script (validação, *honeypot*, nenhum dado devolvido).

## 6. Conferir de ponta a ponta

1. Abra `https://cjramos-shift.github.io/#contact`, preencha e envie.
2. Deve aparecer "Mensagem enviada!", uma nova linha na planilha e o e-mail de aviso.
3. Responder o e-mail de aviso responde direto ao visitante (`Responder para` = e-mail dele).

## Alterar o script depois

- Edite o código, salve e use **Implantar → Gerenciar implantações → ✏️ (editar) → Versão: Nova versão → Implantar**.
- **Não** use "Nova implantação" para atualizar: ela gera **outra URL** `/exec`, e o site continuaria chamando a antiga.

## Limites e cuidados

| Item | Detalhe |
|---|---|
| Cota de e-mails | Contas Google gratuitas enviam cerca de **100 e-mails por dia** pelo Apps Script. Acima disso o envio falha; o site mostra erro e oferece o atalho para o aplicativo de e-mail do visitante, sem perder o texto |
| Spam | *Honeypot* (campo invisível), validação repetida no script e bloqueio de 60 s após cada envio no site |
| Fórmulas | Textos que começam com `=`, `+`, `-` ou `@` são gravados como texto simples (evita injeção de fórmulas na planilha) |
| LGPD | O aviso de privacidade fica junto ao formulário. Para atender a um pedido de exclusão, apague a linha correspondente da planilha e o e-mail de aviso |
| Diagnóstico | Erros do script aparecem em **Apps Script → Execuções** |
