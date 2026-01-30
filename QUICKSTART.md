# 🚀 Guia Rápido de Início

## 📋 Comandos Principais

```bash
# Instalar dependências
npm install

# Popular banco com artigos de exemplo
npm run seed

# Iniciar desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start

# Executar linter
npm run lint
```

## ✅ Checklist de Início Rápido

1. ✅ Projeto Next.js criado
2. ✅ Dependências instaladas
3. ✅ API configurada
4. ✅ Artigos de exemplo adicionados
5. ✅ Servidor rodando em http://localhost:3000

## 🎯 Próximos Passos

### 1. Testar a Aplicação

- Acesse http://localhost:3000
- Navegue pelos artigos
- Teste as rotas dinâmicas
- Verifique o SEO (metadados)

### 2. Preparar para Deploy

Leia o arquivo [DEPLOY.md](DEPLOY.md) para instruções completas de deploy.

Resumo:
```bash
# 1. Commit e push
git add .
git commit -m "feat: Blog completo"
git push origin main

# 2. Deploy na Vercel
# Acesse vercel.com e importe o repositório
```

### 3. Personalizar

Você pode personalizar:

- **Cores**: Edite [tailwind.config.ts](tailwind.config.ts)
- **Fontes**: Modifique [app/layout.tsx](app/layout.tsx)
- **Estilos**: Ajuste [app/globals.css](app/globals.css)
- **Metadados**: Atualize SEO em cada página

## 📁 Estrutura do Projeto

```
blog/
├── app/
│   ├── artigos/[slug]/     # Rotas dinâmicas
│   │   ├── page.tsx        # Página do artigo
│   │   └── not-found.tsx   # Página 404
│   ├── page.tsx            # Página inicial
│   ├── layout.tsx          # Layout global
│   └── globals.css         # Estilos globais
├── lib/
│   ├── api.ts              # Funções de API
│   └── utils.ts            # Utilidades
├── types/
│   └── artigo.ts           # Tipos TypeScript
├── scripts/
│   └── seed-artigos.js     # Popular dados
└── README.md               # Documentação
```

## 🔧 Funcionalidades Implementadas

- ✅ **App Router** - Estrutura moderna do Next.js 15
- ✅ **Rotas Dinâmicas** - Sistema de slug para artigos
- ✅ **Server Components** - Componentes assíncronos
- ✅ **ISR** - Revalidação a cada 60 segundos
- ✅ **SEO Dinâmico** - generateMetadata
- ✅ **TypeScript** - Tipagem completa
- ✅ **Tailwind CSS** - Estilização moderna
- ✅ **Responsive** - Design adaptativo
- ✅ **Dark Mode** - Tema escuro

## 📚 Recursos

- [README.md](README.md) - Documentação completa
- [DEPLOY.md](DEPLOY.md) - Guia de deploy
- [API_REFERENCE.md](API_REFERENCE.md) - Referência da API

## ⚡ Performance

A aplicação está configurada para máxima performance:

- Server-Side Rendering (SSR)
- Incremental Static Regeneration (ISR)
- Otimização automática de imagens
- Code splitting automático
- Lazy loading de componentes

## 🎨 Exemplos de Uso

### Adicionar Novo Artigo

```javascript
// Via script
node scripts/seed-artigos.js

// Via API
fetch('https://crudcrud.com/api/.../artigos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    titulo: "Meu Artigo",
    slug: "meu-artigo",
    autor: "Autor",
    dataPublicacao: "2026-01-30",
    descricao: "Descrição",
    conteudo: "Conteúdo..."
  })
})
```

## 🐛 Troubleshooting

### Erro ao Buscar Artigos

1. Verifique se a API está acessível
2. Execute o script seed novamente
3. Aguarde a revalidação (60s)

### Erro de Build

```bash
# Limpar cache
rm -rf .next
npm run build
```

## 📞 Suporte

- GitHub Issues
- Documentação Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs

---

**Pronto para começar!** 🎉

Execute `npm run dev` e comece a desenvolver!
