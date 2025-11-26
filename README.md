# Market Angola - E-commerce Marketplace

> **Projeto Acadêmico** - Plataforma de e-commerce para conectar empreendedores angolanos com clientes em todo o país.

[![React](https://img.shields.io/badge/React-18.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Stack Tecnológica](#stack-tecnológica)
- [Instalação](#instalação)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Guia de Uso](#guia-de-uso)
- [Credenciais de Teste](#credenciais-de-teste)
- [API Backend](#api-backend)
- [Screenshots](#screenshots)
- [Troubleshooting](#troubleshooting)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## Sobre o Projeto

**Market Angola** é uma plataforma completa de marketplace desenvolvida como projeto acadêmico para faculdade. O sistema permite que pequenos empreendedores de Angola (especialmente de Lubango) criem suas lojas virtuais, cadastrem produtos e vendam online, enquanto clientes podem navegar, comprar e acompanhar seus pedidos.

### Diferenciais

- ✅ Interface limpa e intuitiva
- ✅ Sistema completo de carrinho (anônimo e autenticado)
- ✅ Gestão completa de pedidos
- ✅ Área administrativa para vendedores
- ✅ Painel de aprovação para administradores
- ✅ Responsivo (mobile-first)
- ✅ Código bem documentado e comentado

---

## Funcionalidades

### Para Clientes (Buyers)

- [x] Navegação e busca de produtos
- [x] Filtros por categoria
- [x] Adicionar produtos ao carrinho
- [x] Carrinho persistente (localStorage)
- [x] Finalizar compra (checkout)
- [x] Acompanhar pedidos
- [x] Lista de desejos (wishlist)
- [x] Editar perfil e alterar senha
- [x] Histórico completo de pedidos

### Para Vendedores (Sellers)

- [x] Dashboard com estatísticas
- [x] Criar e gerenciar loja
- [x] CRUD completo de produtos
- [x] Buscar produtos da loja
- [x] Gerenciar estoque
- [x] Visualizar pedidos recebidos
- [x] Atualizar status dos pedidos
- [x] Acompanhar receita total

### Para Administradores (Admins)

- [x] Listar vendedores pendentes
- [x] Aprovar/reprovar vendedores
- [x] Visualizar informações dos vendedores

---

## Stack Tecnológica

### Frontend

- **React 18** - Biblioteca JavaScript
- **Vite** - Build tool e dev server
- **React Router v6** - Roteamento SPA
- **TailwindCSS** - Framework CSS utility-first
- **Axios** - Cliente HTTP
- **React Hook Form** - Gerenciamento de formulários
- **React Toastify** - Notificações
- **React Icons** - Biblioteca de ícones

### Backend (Já Pronto)

- **Django 4.x** - Framework Python
- **Django REST Framework** - API REST
- **JWT** - Autenticação com tokens

### Gerenciamento de Estado

- **Context API** - Estado global (Auth, Cart)

---

## Instalação

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn
- Backend Django rodando em `http://localhost:8000`

### Passo 1: Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/market-angola-frontend.git
cd market-angola-frontend
```

### Passo 2: Instalar Dependências

```bash
npm install
```

### Passo 3: Configurar Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` na raiz:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

### Passo 4: Rodar o Projeto

```bash
npm run dev
```

Acesse: `http://localhost:5173`

---

## Estrutura do Projeto

```md
market-angola-frontend/
├── public/                      # Arquivos estáticos
├── src/
│   ├── components/
│   │   ├── common/              # Componentes reutilizáveis
│   │   ├── layout/              # Header, Footer
│   │   └── product/             # ProductCard, ProductList
│   ├── pages/
│   │   ├── Home.jsx             # Landing page
│   │   ├── ProductList.jsx      # Listagem de produtos
│   │   ├── ProductDetail.jsx    # Detalhes do produto
│   │   ├── Cart.jsx             # Carrinho
│   │   ├── Checkout.jsx         # Finalizar compra
│   │   ├── Orders.jsx           # Meus pedidos
│   │   ├── OrderDetail.jsx      # Detalhes do pedido
│   │   ├── Profile.jsx          # Perfil do usuário
│   │   ├── Wishlist.jsx         # Lista de desejos
│   │   ├── Login.jsx            # Login
│   │   ├── Register.jsx         # Registro
│   │   ├── seller/
│   │   │   ├── Dashboard.jsx        # Dashboard vendedor
│   │   │   ├── SellerProducts.jsx   # Gerenciar produtos
│   │   │   ├── ProductForm.jsx      # Criar/Editar produto
│   │   │   ├── SellerOrders.jsx     # Pedidos recebidos
│   │   │   └── ManageStore.jsx      # Gerenciar loja
│   │   └── admin/
│   │       └── ApproveSellers.jsx   # Aprovar vendedores
│   ├── context/
│   │   ├── AuthContext.jsx      # Context de autenticação
│   │   └── CartContext.jsx      # Context do carrinho
│   ├── services/
│   │   ├── api.js               # Axios configurado
│   │   ├── authService.js       # Serviços de auth
│   │   ├── productService.js    # Serviços de produtos
│   │   └── orderService.js      # Serviços de pedidos
│   ├── utils/
│   │   └── formatters.js        # Funções auxiliares
│   ├── App.jsx                  # Componente principal
│   ├── index.css                # Estilos globais
│   └── main.jsx                 # Entry point
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js           # Config do Tailwind
├── vite.config.js               # Config do Vite
└── README.md
```

---

## Guia de Uso

### Como Comprador

1. **Criar Conta**
   - Acesse `/register`
   - Escolha "Comprador"
   - Preencha os dados

2. **Navegar Produtos**
   - Vá em "Produtos"
   - Use filtros por categoria
   - Busque produtos específicos

3. **Adicionar ao Carrinho**
   - Clique em "Adicionar ao Carrinho"
   - Ajuste quantidades
   - Continue comprando ou vá para o carrinho

4. **Finalizar Compra**
   - Revise itens no carrinho
   - Clique em "Finalizar Compra"
   - Preencha endereço
   - Escolha método de pagamento
   - Confirme o pedido

5. **Acompanhar Pedidos**
   - Acesse "Meus Pedidos"
   - Veja status de cada pedido
   - Clique em "Ver Detalhes" para mais info

### Como Vendedor

1. **Criar Conta de Vendedor**
   - Registre-se como "Vendedor"
   - Aguarde aprovação do admin

2. **Criar Loja**
   - Após aprovação, vá em "Minha Loja"
   - Preencha nome e descrição
   - Salve

3. **Adicionar Produtos**
   - Vá em "Meus Produtos"
   - Clique em "Adicionar Produto"
   - Preencha:
     - Nome
     - Descrição
     - Preço
     - Quantidade em estoque
     - Categoria
   - Salve

4. **Gerenciar Pedidos**
   - Acesse "Pedidos Recebidos"
   - Veja novos pedidos
   - Atualize status:
     - Confirmar → Processar → Enviar → Entregar

5. **Acompanhar Vendas**
   - Dashboard mostra:
     - Total de pedidos
     - Receita total
     - Produtos cadastrados
     - Pedidos pendentes

### Como Administrador

1. **Login**
   - Use credenciais de admin

2. **Aprovar Vendedores**
   - Vá em "Aprovar Vendedores"
   - Revise solicitações
   - Clique em "Aprovar" ou "Recusar"

---

## Credenciais de Teste

### Backend fornece estas contas de teste

```md
Comprador:
  Usuário: comprador_teste
  Senha: Test@123

Vendedor (Aprovado):
  Usuário: vendedor_aprovado
  Senha: Test@123

Administrador:
  Usuário: admin_teste
  Senha: Test@123
```

---

## API Backend

### Base URL

```md
http://localhost:8000/api/v1
```

### Documentação Completa

```md
http://localhost:8000/api/docs/
```

### Principais Endpoints

#### Autenticação

```md
POST /auth/register/           - Registrar usuário
POST /auth/token/              - Login (JWT)
POST /auth/token/refresh/      - Renovar token
GET  /auth/profile/            - Perfil do usuário
```

#### Produtos

```md
GET  /products/                - Listar produtos
GET  /products/{slug}/         - Detalhes
GET  /products/search/?query=  - Buscar
POST /products/seller/create/  - Criar (vendedor)
```

#### Carrinho

```md
POST /cart/create/             - Criar carrinho
POST /cart/add/                - Adicionar item
GET  /cart/user/               - Carrinho do usuário
POST /cart/merge/              - Mesclar carrinhos
```

#### Pedidos

```md
POST /orders/create/           - Criar pedido
GET  /orders/                  - Listar meus pedidos
GET  /orders/{order_number}/   - Detalhes
GET  /orders/seller/orders/    - Pedidos da loja
```

#### Admin

```md
GET  /auth/admin/pending-sellers/         - Vendedores pendentes
POST /auth/admin/approve-seller/{id}/     - Aprovar vendedor
```

---

## Screenshots

### Home

![Home](docs/screenshots/home.png)

### Produtos

![Produtos](docs/screenshots/products.png)

### Carrinho

![Carrinho](docs/screenshots/cart.png)

### Dashboard Vendedor

![Dashboard](docs/screenshots/seller-dashboard.png)

---

## Troubleshooting

### Erro de CORS

Se houver erro de CORS, verifique se o backend Django tem:

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
]
```

### Token Expira Rapidamente

O sistema renova tokens automaticamente. Se continuar com problemas:

1. Limpe o localStorage: `localStorage.clear()`
2. Faça login novamente

### Carrinho Não Sincroniza

1. Verifique se o `cart_code` está no localStorage
2. Faça logout e login novamente
3. O carrinho será mesclado automaticamente

### Produtos Não Carregam

1. Verifique se o backend está rodando
2. Abra o console do navegador (F12)
3. Verifique erros na aba Network

### Não Consigo Criar Produtos

1. Certifique-se de estar logado como vendedor
2. Verifique se criou a loja primeiro (`/seller/store`)
3. Verifique se o vendedor foi aprovado

---

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint
npm run lint
```

---

## Estatísticas do Projeto

- **Linhas de Código:** ~8.000+
- **Componentes:** 30+
- **Páginas:** 20+
- **Context APIs:** 2 (Auth, Cart)
- **Serviços:** 4 (API, Auth, Products, Orders)
- **Rotas:** 25+

---

## Melhorias Futuras

### Funcionalidades

- [ ] Upload real de imagens de produtos
- [ ] Sistema de reviews e ratings
- [ ] Chat entre comprador e vendedor
- [ ] Notificações push
- [ ] Cupons de desconto
- [ ] Sistema de afiliados
- [ ] Programa de fidelidade

### Técnicas

- [ ] Testes automatizados (Jest, Cypress)
- [ ] PWA (Progressive Web App)
- [ ] Server-Side Rendering (Next.js)
- [ ] TypeScript
- [ ] Storybook para components
- [ ] CI/CD pipeline
- [ ] Docker containerization

### UX/UI

- [ ] Dark mode
- [ ] Animações mais elaboradas
- [ ] Gráficos interativos
- [ ] Tour guiado para novos usuários
- [ ] Acessibilidade (WCAG 2.1)

---

## Contribuindo

Este é um projeto acadêmico, mas sugestões são bem-vindas!

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## Notas Importantes

### Sistema de Pagamento

O sistema de pagamento é **simulado**. O backend retorna sucesso/falha aleatoriamente em modo de teste. Em produção, seria necessário integrar com:

- Multicaixa Express
- Unitel Money
- PayPal
- Stripe

### Upload de Imagens

Atualmente usa **placeholders**. Para implementar upload real:

1. Configurar backend para multipart/form-data
2. Usar biblioteca como `react-dropzone`
3. Armazenar em serviço como AWS S3 ou Cloudinary

### Performance

Para melhorar performance em produção:

- Implementar lazy loading de componentes
- Otimizar imagens
- Usar CDN para assets
- Implementar caching
- Code splitting

---

## Suporte

Para dúvidas sobre o projeto:

- **Email:** suporte@marketangola.ao (fictício)
- **Documentação:** [Link para docs]
- **Issues:** [GitHub Issues]

---

## Licença

Este projeto foi desenvolvido como trabalho acadêmico e é de uso educacional.

**Projeto Acadêmico** - Faculdade [Nome da Faculdade]

Desenvolvido por: [Seu Nome]

Curso: [Seu Curso]

Ano: 2024

---

## Agradecimentos

- **Django REST Framework** - Backend robusto
- **React Community** - Ecossistema incrível
- **TailwindCSS** - Framework CSS fantástico
- **Vite** - Build tool super rápida
- **Professores** - Orientação e apoio
- **Colegas** - Feedback e sugestões

---

## Características Técnicas Destacadas

### Context API para Estado Global

```javascript
// AuthContext para autenticação
// CartContext para carrinho
// Sem Redux - mais simples e direto
```

### Interceptors do Axios

```javascript
// Renovação automática de tokens
// Tratamento centralizado de erros
// Headers automáticos
```

### React Hook Form

```javascript
// Validações robustas
// Performance otimizada
// Menos re-renders
```

### Responsividade Mobile-First

```javascript
// TailwindCSS breakpoints
// Grid e Flexbox
// Hamburger menu mobile
```

---

## Roadmap

### Fase 1: Setup & Autenticação

- Login/Registro
- JWT tokens
- Rotas protegidas

### Fase 2: Produtos & Carrinho

- Listagem e busca
- Carrinho funcional
- Checkout

### Fase 3: Pedidos & Perfil

- Meus pedidos
- Perfil do usuário
- Lista de desejos

### Fase 4: Área do Vendedor

- Dashboard
- CRUD produtos
- Gerenciar pedidos

### Fase 5: Admin

- Aprovar vendedores
- Gestão de usuários

---

<div align="center">

**Desenvolvido com ❤️ em Angola** 🇦🇴

⭐ Se este projeto te ajudou, deixe uma estrela!

</div>
