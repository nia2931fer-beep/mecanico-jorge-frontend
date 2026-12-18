# Mecânico Jorge Auto Peças — Front-end

React 18 + Vite + React Router. Layout fiel ao PDF de design (testado lado a lado em 1456×819, 1920×1080, 1366×768, 1024×768, 768×1024, 390×844 e 320×640).

## Como rodar
```bash
npm install
cp .env.example .env     # aponta o site para a API FastAPI
npm run dev              # terminal 1: site em http://localhost:5173
npm run build            # produção (pasta dist/)
```
O back-end deve estar ativo em outro terminal na porta 8000:
```bash
cd "../mec. Jorge backend"
venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```
O atalho `@` aponta para `src/` (ex.: `import Button from '@/shared/components/Button/Button'`).

### Contas de teste (db.json — apenas desenvolvimento)
| E-mail | Senha | Papel |
|---|---|---|
| cliente@mecanicojorge.com | demo123 | client |
| admin@mecanicojorge.com | admin123 | admin |

> ⚠️ O login por json-server compara a senha no navegador: serve **só para desenvolver**. Em produção troque `src/shared/auth/authService.js` por `POST /auth/login` no back-end (senha com hash, sessão em cookie httpOnly).
> Se você já tem um `db.json` próprio, copie para ele as coleções `users`, `products` e `messages` do arquivo deste projeto (ou ajuste os caminhos em `authService.js`, `useProducts.js` e `contactService.js`).

## Páginas de erro — cada situação com o código HTTP certo
| Código | Quando aparece | Onde |
|---|---|---|
| **401** Acesso não autorizado | Abrir `/conta` ou `/admin` sem estar logado | `ProtectedRoute` (botão **Entrar** leva ao login e volta depois) |
| **403** Acesso negado | Logado como `client` abrindo `/admin` | `ProtectedRoute roles={['admin']}` |
| **404** Página não encontrada | Qualquer URL que não existe | `NotFoundPage` |
| **500** Algo deu errado | Um componente quebra ao renderizar | `ErrorBoundary` (cabeçalho e rodapé continuam na tela) |
| **501** Recurso em breve | Links que existem na tela mas a função não: `/cadastro`, `/recuperar-senha`, `/busca`, `/carrinho`, `/admin`, e o botão "Entre com Google" | `FeatureUnavailablePage` |
| **502** Resposta inválida | API devolveu algo que não é JSON/lista | `api.js` |
| **503** Serviço indisponível | API fora do ar / sem internet | produtos (com "Tentar novamente"), login e contato |
| **504** Tempo esgotado | API não respondeu em 8 s | `api.js` |

Outros cuidados contra telas em branco/erros imprevistos: faixa **"Sem conexão com a internet"** (offline), imagem de produto quebrada vira quadro com ícone, mapa tem imagem estática de reserva, "Telefone" nunca vira link `tel:` quebrado (enquanto o número for `35********`), título da aba muda em cada página (`401 — Acesso não autorizado | …`), envio duplo do formulário é bloqueado e o primeiro campo inválido recebe foco.
Para ver a página 500: `npm run dev` e acesse `/__teste-erro-500` (a rota só existe em desenvolvimento).

## Paleta de cores (extraída do PDF)
| Cor | Hex | Token | Uso |
|---|---|---|---|
| Preto | `#050505` | `--color-black` | Fundo, cabeçalho, rodapé |
| Vermelho | `#EB0F16` | `--color-red` | Botões, títulos, item ativo, ícones |
| Grafite | `#141414` | `--color-surface` | Cards de serviços, painel do hero, área do cliente |
| Cinza borda | `#323232` | `--color-border` | Bordas de cards e campos escuros |
| Cinza claro | `#EEEEEE` | `--color-light` | Fundo das páginas Sobre e Produtos |
| Branco | `#FFFFFF` | `--color-white` | Textos sobre preto, faixa do "Sobre", cards de produto |
| Cinza texto | `#AFAFAF` | `--color-text-muted` | Textos secundários sobre preto |
| Verde WhatsApp | `#43E660` | `--color-whatsapp` | Botão "Chamar no whatsapp" |

Definidas em `src/shared/styles/tokens.css` — nunca use hex direto nos componentes.

## Estrutura (área → página → seção)
Regra: **o que compõe uma página mora junto, na pasta dela.** Só vai para `shared/` o que é usado por mais de uma área.
```
public/                          favicon e imagens dos produtos (o db.json as referencia por URL)
db.json                          dados de exemplo do json-server
src/
  main.jsx · App.jsx             entrada, provedor de login e mapa de rotas
  areas/
    public/                      ── ÁREA PÚBLICA
      home/      HomePage · HeroIntro/ · HeroPhoto/ · Highlights/ (+FeatureHighlight, icons/) · images/
      about/     AboutPage · AboutBanner/ · AboutPhoto/ · AboutContent/ (+ChecklistItem) · images/
      services/  ServicesPage · ServiceCard/ · services.data.js
      products/  ProductsPage · ProductFilters/ · ProductList/ · ProductCard/ · useProducts.js · useProductFilter.js · products.data.js
      contact/   ContactPage · ContactIntro/ · ContactChannels/ (+ContactInfoItem) · ContactMap/ · ContactForm/ · AddressCard/ · contactService.js · images/
      login/     LoginPage · LoginIntro/ · LoginForm/
      errors/    NotFoundPage (404) · FeatureUnavailablePage (501)
    private/                     ── ÁREA PRIVADA (exige login)
      client-area/  ClientAreaPage (/conta) · ClientAreaHeader/ · ClientSection/
  shared/
    auth/        AuthContext · ProtectedRoute (401/403) · authService
    errors/      errorCatalog · HttpError · ErrorPage/ · ErrorState/ · ErrorBoundary · CrashTest
    layouts/     PublicLayout · AccountLayout · Header/ · Footer/
    components/  Button/ · Logo/ · PageTitle/ · OfflineBanner/ · ScrollToTop
    hooks/ · data/ · utils/ · services/ (api.js) · styles/ · assets/
```

## Rotas
| Rota | Área | Resultado |
|---|---|---|
| `/` `/sobre` `/servicos` `/produtos` `/contato` | pública | páginas do site |
| `/login` | pública | login (logado → vai para `/conta`) |
| `/busca` | pública | pesquisa de produtos e serviços ativos |
| `/cadastro` `/recuperar-senha` | pública | **501** para cadastro; recuperação disponível |
| `/conta` | **privada** | área do cliente · **401** sem login |
| `/admin` | **privada** | **401** sem login · **403** sem papel admin · 501 para admin (painel ainda não existe) |
| qualquer outra | — | **404** |

## Pendências (procure por `TODO` no código)
- Confirmar número do WhatsApp, telefone fixo e cidade do mapa (`src/shared/data/site.js`).
- Marcas "A definir" e descrições dos produtos (`products.data.js` e `db.json`).
- Trocar o login do json-server por autenticação real; conectar cadastro, recuperação de senha, busca e carrinho.
- Trocar as imagens recortadas do PDF por fotos em alta resolução.

## Dia 13 — Página Sobre e Instagram

A página `/sobre` apresenta informações da oficina e da loja e um carrossel público
de posts do Instagram. O front-end busca os posts em `GET /instagram/posts`; o token
fica somente no backend. Sem token ou se o Instagram estiver indisponível, a página
continua funcionando e mantém o link para o perfil.

Para exibir as fotos da oficina e da loja, coloque `oficina.jpg` e `loja.jpg` em
`public/images/`. Os caminhos e textos são configurados em
`src/areas/public/about/about.data.js`. Consulte `LEIAME-FRONT.md` para detalhes da
integração.

## Dia 14 — Produtos em prateleiras

A página `/produtos` organiza os produtos em prateleiras por seção. A busca,
os filtros de marca e categoria e os botões rápidos continuam disponíveis.
Cada prateleira mostra os produtos numa linha rolável; o botão “Ver todos”
expande os cards em várias linhas.

O painel administrativo também permite escolher ou criar a seção de cada produto.
Os produtos antigos sem seção são agrupados em `Outros`. As regras de ordem e
agrupamento ficam em `src/areas/public/products/sections.js`.
