# Para Violet 💙

Site estático feito sob medida para publicar no GitHub Pages.

## Estrutura do projeto

- `index.html` — estrutura da página e seções
- `style.css` — estilos e responsividade (celular, tablet e desktop)
- `script.js` — interações, galeria, carta, linha do tempo, potinho de motivos e música via YouTube
- `fotos-web/` — imagens otimizadas (`mini/` e `grande/`) e lista `fotos.js`
- `atualizar-fotos.ps1` — script PowerShell para processar fotos novas da pasta `fotos/` para `fotos-web/`
- `.nojekyll` — desativa o processamento Jekyll no GitHub Pages

## Como atualizar as fotos

1. Adicione ou remova imagens na pasta `fotos/`.
2. Execute o script no PowerShell:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\atualizar-fotos.ps1
   ```
3. O script gera as miniaturas e versões ampliadas em `fotos-web/` e atualiza `fotos-web/fotos.js`.

## Como publicar no GitHub Pages

### Sem Git instalado (pelo navegador)
1. Crie um repositório no GitHub (ex.: `site-violet`).
2. Clique em **Add file > Upload files** e envie em lotes (o upload pelo navegador aceita até 100 arquivos por vez):
   - Lote 1: `index.html`, `style.css`, `script.js`, `.nojekyll`, `.gitignore`, `README.md` e `fotos-web/fotos.js` (mantendo `fotos-web/`).
   - Lote 2: conteúdo de `fotos-web/mini/`.
   - Lote 3: conteúdo de `fotos-web/grande/`.
   - *(Não precisa subir a pasta `fotos/` original.)*
3. Vá em **Settings > Pages**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.

### Com Git ou GitHub Desktop
Basta enviar o repositório normalmente — o `.gitignore` já ignora a pasta `fotos/` original e mantém `fotos-web/`.
