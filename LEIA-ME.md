# Bora Ali — Protótipo navegável

Site de vendas de pacotes de turismo com pagamento via **Pix sem taxa**, área do cliente e painel administrativo.

Este protótipo foi construído em **HTML + CSS + JavaScript puros** (sem frameworks, sem build), para você:

1. apresentar a experiência para a empresa de turismo em qualquer navegador;
2. usar como base visual do produto na proposta comercial.

## Como rodar

Basta abrir qualquer página no navegador. A ordem sugerida da demonstração:

1. `index.html` — vitrine: novos pacotes, destinos e como funciona
2. `pacotes.html` — catálogo com filtros (busca, destino, categoria, preço)
3. `pacote.html` — detalhe do pacote com o que está incluso e vagas
4. `checkout.html` — compra com Pix (QR Code + chave copia e cola) sem taxa
5. `minhas-passagens.html` — área do cliente: busque pelo e-mail usado na compra
6. `admin.html` — painel administrativo da agência

### Acesso do painel administrativo (demonstração)

- Usuário: `admin`
- Senha: `bora123`

No painel você pode cadastrar destinos, criar/editar pacotes, ver o resumo de vendas e gerenciar as passagens (check-in e cancelamento).

> Importante: neste protótipo os dados ficam no `localStorage` do navegador (cada visitante vê o próprio estado inicial). Em produção, a camada de dados é substituída pelo banco PostgreSQL do Neon.tech, sem mudar o visual.

## Estrutura

```
bora-ali-demo/
├── index.html              # Home (vitrine)
├── pacotes.html            # Catálogo com filtros
├── pacote.html             # Detalhe do pacote
├── checkout.html           # Pagamento via Pix (sem taxa)
├── minhas-passagens.html   # Área do cliente
├── admin.html              # Painel administrativo
├── css/style.css           # Estilos (paleta azul-marinho/turquesa)
├── js/store.js             # Camada de dados (localStorage → Neon em produção)
└── LEIA-ME.md
```

## Deploy em produção (GitHub + Vercel + Neon.tech)

1. **GitHub** — crie um repositório e envie estes arquivos (`git init`, `git add .`, `git commit`, `git push`).
2. **Vercel** — importe o repositório em vercel.com. Vercel detecta o site estático e publica com HTTPS e CDN, sem configuração.
3. **Neon.tech** — crie um projeto PostgreSQL gratuito e obtenha a string de conexão. As funções do `store.js` (destinos, pacotes, passagens) passam a chamar endpoints da API conectados a esse banco.
4. Domínio próprio: aponte o DNS do domínio da agência para o Vercel.

## Observações técnicas

- O QR Code exibido no checkout é ilustrativo; em produção cada pedido gera um QR Code Pix único pela API do PSP/banco.
- Pagamentos pessoa física/MEI via chave Pix não têm taxa — por isso o selo "Pix sem taxa" do produto.
