# Music House — Versão estática (HTML/CSS/JS)

Versão estática completa do e-commerce Music House, convertida do projeto React/Vite original para HTML, CSS e JavaScript puros (sem build, sem dependências).

## 🚀 Como usar

Basta abrir `index.html` em qualquer navegador moderno. Nenhuma instalação ou servidor é necessário.

Para uma melhor experiência (URLs limpas, evitar bloqueios CORS), você pode rodar um servidor local simples:

```bash
# Python 3
python3 -m http.server 8080

# Node (npx)
npx serve .

# PHP
php -S localhost:8080
```

Depois abra `http://localhost:8080`.

## 📁 Estrutura

```
music-house-static/
├── index.html                # Home
├── loja.html                 # Catálogo completo
├── categoria.html            # ?slug=guitarras
├── produto.html              # ?slug=fender-strat-player
├── carrinho.html             # Carrinho (localStorage)
├── checkout.html             # Finalização
├── ofertas.html, lancamentos.html, usados.html
├── marcas.html, busca.html, blog.html, blog-post.html
├── lojas.html, sobre.html, ajuda.html
├── privacidade.html, termos.html, frete.html
│
├── contato.html, orcamento.html, assistencia.html
├── troca.html, revenda.html, aulas.html
├── locacao.html, newsletter.html
│
├── login.html, cadastro.html, recuperar-senha.html
├── conta.html
├── conta/
│   ├── pedidos.html
│   ├── wishlist.html
│   ├── enderecos.html
│   └── configuracoes.html
│
├── admin/
│   ├── login.html
│   ├── dashboard.html
│   ├── produtos.html
│   └── categorias.html
│
├── 404.html
│
├── css/styles.css            # Design system completo
├── js/
│   ├── data.js               # Catálogo + carrinho (localStorage)
│   └── components.js         # Templates reutilizáveis (Navbar, Footer, etc)
│
└── images/                   # Imagens originais do projeto
    ├── hero-studio.jpg
    └── cat-*.jpg (8 categorias)
```

## ✨ Funcionalidades

- ✅ 39 páginas HTML completas
- ✅ Carrinho funcional com `localStorage`
- ✅ Sistema de design dark "studio" com tokens HSL (preserva o visual original)
- ✅ Animações: VU meter, marquee de marcas, fade-up
- ✅ Formulários funcionais (validação + toast de feedback)
- ✅ Layout responsivo (mobile / tablet / desktop)
- ✅ Painel admin com sidebar fixa e tabelas CRUD

## 🎨 Design System

Cores HSL definidas em `css/styles.css`:
- **Primary**: amber neon (`32 100% 56%`) — VU meter glow
- **Accent**: deep red (`350 85% 58%`)
- **Background**: dark blue-black (`220 18% 6%`)
- **Fonts**: Space Grotesk (display) + JetBrains Mono (mono)

## 📝 Notas

- Os dados (produtos, categorias) estão hard-coded em `js/data.js` (sem backend).
- O carrinho persiste no `localStorage` do navegador.
- Os formulários simulam envio (mostram toast de sucesso, sem requisição real).
- Para deploy, basta enviar todos os arquivos para qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, etc).
