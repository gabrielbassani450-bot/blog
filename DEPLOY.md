# 🚀 Instruções de Deploy na Vercel

## Passo 1: Preparar o Repositório GitHub

### 1.1 Adicionar e Commitar Arquivos

```bash
# Verificar status
git status

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "feat: Aplicação de blog completa com Next.js 15"
```

### 1.2 Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em "New repository"
3. Dê um nome (ex: `nextjs-blog`)
4. NÃO inicialize com README (já temos um)
5. Clique em "Create repository"

### 1.3 Enviar Código para o GitHub

```bash
# Adicionar remote origin (substitua seu-usuario e seu-repo)
git remote add origin https://github.com/seu-usuario/seu-repo.git

# Renomear branch para main (se necessário)
git branch -M main

# Fazer push
git push -u origin main
```

## Passo 2: Deploy na Vercel

### 2.1 Acessar Vercel

1. Vá para [vercel.com](https://vercel.com)
2. Clique em "Sign Up" ou "Login"
3. Faça login com sua conta GitHub

### 2.2 Importar Projeto

1. No dashboard, clique em **"Add New..."** → **"Project"**
2. Selecione o repositório que você acabou de criar
3. Clique em **"Import"**

### 2.3 Configurar Projeto

A Vercel detecta automaticamente que é um projeto Next.js. Verifique:

- **Framework Preset**: Next.js ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅
- **Install Command**: `npm install` ✅

### 2.4 Deploy

1. Clique em **"Deploy"**
2. Aguarde a build finalizar (1-3 minutos)
3. ✨ Seu site estará no ar!

## Passo 3: Acessar a Aplicação

Após o deploy, você receberá:
- **URL de Produção**: `https://seu-projeto.vercel.app`
- **URL de Preview**: Para cada commit

## Passo 4: Popular com Artigos

### 4.1 Executar Script Localmente

```bash
# Adicionar artigos de exemplo
node scripts/seed-artigos.js
```

### 4.2 Verificar na Aplicação

Acesse sua URL da Vercel e veja os artigos aparecerem!

## 📋 Checklist Final

- [ ] ✅ Código enviado para GitHub
- [ ] ✅ Deploy realizado na Vercel
- [ ] ✅ URL pública acessível
- [ ] ✅ Artigos populados
- [ ] ✅ SEO funcionando (verificar metadados)
- [ ] ✅ Rotas dinâmicas funcionando
- [ ] ✅ Design responsivo

## 🔗 Links para Entrega

Após concluir, você terá:

1. **Repositório GitHub**: `https://github.com/seu-usuario/seu-repo`
2. **Aplicação ao Vivo**: `https://seu-projeto.vercel.app`

## ⚙️ Configurações Adicionais (Opcional)

### Domínio Customizado

1. No dashboard da Vercel, vá em **Settings** → **Domains**
2. Adicione seu domínio personalizado
3. Configure o DNS conforme instruções

### Variáveis de Ambiente

Se quiser usar variáveis de ambiente:

1. Vá em **Settings** → **Environment Variables**
2. Adicione: `NEXT_PUBLIC_API_URL`
3. Valor: `https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f`
4. Redeploy o projeto

### Monitoramento

- **Analytics**: Ative em **Analytics** para ver métricas de uso
- **Speed Insights**: Monitore performance em **Speed Insights**

## 🐛 Troubleshooting

### Build Falhou

```bash
# Testar build localmente
npm run build

# Se funcionar localmente, verificar logs na Vercel
```

### Artigos Não Aparecem

1. Verifique se a API está funcionando
2. Execute o script seed novamente
3. Aguarde a revalidação (60 segundos)

### Erro 404 nas Rotas Dinâmicas

- Verifique se o slug está correto
- Confirme que `generateStaticParams` está funcionando

## 📞 Suporte

- **Documentação Vercel**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **GitHub Issues**: Crie uma issue no seu repositório

---

✨ **Parabéns!** Sua aplicação de blog está no ar! 🎉
