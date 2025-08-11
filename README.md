# Site de Clínica Odontológica (Bootstrap 5 + JavaScript)

Website institucional moderno, responsivo e focado em Odontopediatria. Construído com HTML5, Bootstrap 5, Bootstrap Icons e JavaScript puro.

## Recursos
- Layout responsivo e profissional (Navbar fixa, Hero, Serviços, Sobre, Depoimentos, Contato + Agendamento e Rodapé)
- Integração com WhatsApp (gera mensagem com dados do formulário)
- Validação de formulário usando HTML5/Bootstrap + modal de sucesso
- Botão flutuante do WhatsApp
- Paleta de cores baseada na referência: azul (primário) + verde água (accent)

## Estrutura
```
DentistaSite/
├─ index.html
└─ assets/
   ├─ css/
   │  └─ styles.css
   └─ js/
      └─ main.js
```

## Como executar localmente
- Opção 1: abra `index.html` diretamente no navegador.
- Opção 2: servir via HTTP (recomendado para testes de navegação entre seções):

```bash
# Python 3
python -m http.server 5500 -d "g:/Meu Drive/06-IA/DentistaSite"

# ou com Node (se tiver npx)
npx serve "g:/Meu Drive/06-IA/DentistaSite" -l 5500
```
Acesse: http://localhost:5500

## Personalização rápida
1. Telefone/WhatsApp
   - Em `assets/js/main.js`, altere a constante `phoneRaw` para seu número no formato só dígitos com DDI (ex.: `5585XXXXXXXX`).
   - Em `index.html`, atualize os links `tel:` e `wa.me` (se quiser).
2. Endereço, e-mail e redes
   - Edite a seção “Contato” e o Rodapé no `index.html`.
3. Imagens
   - Substitua os links do Unsplash por suas próprias imagens. Mantive `aspect-ratio` para recorte responsivo.
4. Cores
   - A cor de destaque (accent) está em `:root --accent` no `assets/css/styles.css`.
5. SEO básico
   - Ajuste `<title>` e a meta `description` no `<head>` do `index.html`.
   - Troque o favicon se desejar.

## Deploy
- Netlify (drag & drop):
  1) Entre em app.netlify.com, clique em “Add new site” → “Deploy manually”.
  2) Faça upload da pasta `DentistaSite` (ou selecione `index.html` e a pasta `assets`).
- Vercel:
  1) `Import Project` → selecione este diretório como projeto estático.
  2) Build/Output: não precisa de build; a saída é a própria pasta.
- GitHub Pages:
  1) Suba os arquivos em um repositório.
  2) Settings → Pages → Branch `main` e `/root`. Salve e aguarde a publicação.

## Acessibilidade e boas práticas
- Contraste reforçado nas CTAs e feedbacks visuais no foco/hover via Bootstrap.
- Texto alternativo em imagens principais.
- Navegação mobile: colapso da Navbar ao clicar em um link de seção.

## Tecnologias
- Bootstrap 5 (CDN) e Bootstrap Icons
- Google Fonts (Poppins)
- HTML5 + JavaScript

## Licença
Este projeto é fornecido sob a licença MIT. Use livremente em projetos pessoais e comerciais.

## Suporte
Se quiser, envie o número de WhatsApp, endereço e imagens que eu já ajusto tudo e publico para você no Netlify/Vercel.
