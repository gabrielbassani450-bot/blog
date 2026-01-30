# Testando a API

## Listar Todos os Artigos

```bash
curl https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f/artigos
```

## Criar um Novo Artigo

```bash
curl -X POST https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f/artigos \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Meu Novo Artigo",
    "slug": "meu-novo-artigo",
    "autor": "Seu Nome",
    "dataPublicacao": "2026-01-30",
    "descricao": "Uma descrição interessante",
    "conteudo": "Conteúdo completo do seu artigo..."
  }'
```

## Atualizar um Artigo

```bash
curl -X PUT https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f/artigos/ID_DO_ARTIGO \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Título Atualizado",
    "slug": "titulo-atualizado",
    "autor": "Autor Atualizado",
    "dataPublicacao": "2026-01-30",
    "descricao": "Descrição atualizada",
    "conteudo": "Conteúdo atualizado..."
  }'
```

## Deletar um Artigo

```bash
curl -X DELETE https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f/artigos/ID_DO_ARTIGO
```

## Dicas

- Substitua `ID_DO_ARTIGO` pelo `_id` retornado pela API
- O slug deve ser único e em formato URL-friendly
- A data deve estar no formato ISO (YYYY-MM-DD)
- Para testar no navegador, você pode usar extensões como REST Client ou Postman
