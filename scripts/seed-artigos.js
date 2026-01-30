const API_URL = "https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f/artigos";

const artigosExemplo = [
  {
    titulo: "Introdução ao Next.js 15 e App Router",
    slug: "introducao-nextjs-15-app-router",
    autor: "Maria Silva",
    dataPublicacao: "2026-01-30",
    descricao: "Descubra as novidades do Next.js 15 e como o App Router revoluciona o desenvolvimento web moderno.",
    conteudo: `O Next.js 15 trouxe mudanças significativas na forma como desenvolvemos aplicações React. O App Router é uma das principais inovações, oferecendo uma arquitetura baseada em Server Components por padrão.

Principais Vantagens:

1. Server Components por Padrão
Todos os componentes são renderizados no servidor, melhorando significativamente o desempenho e o SEO. Isso reduz o JavaScript enviado ao cliente e melhora o tempo de carregamento inicial.

2. Data Fetching Simplificado
Agora você pode usar async/await diretamente nos componentes, sem necessidade de useEffect ou bibliotecas de terceiros:

async function Page() {
  const data = await fetch('https://api.exemplo.com/dados');
  return <div>{data}</div>;
}

3. Layouts Aninhados
Crie layouts que persistem entre navegações, mantendo o estado e evitando re-renderizações desnecessárias.

4. Streaming e Suspense
Renderize partes da página conforme ficam prontas, melhorando a percepção de velocidade da aplicação.

Conclusão:
O App Router representa um grande avanço no ecossistema Next.js, tornando o desenvolvimento mais intuitivo e performático.`
  },
  {
    titulo: "TypeScript: Boas Práticas para Projetos Escaláveis",
    slug: "typescript-boas-praticas-projetos-escalaveis",
    autor: "João Santos",
    dataPublicacao: "2026-01-29",
    descricao: "Aprenda as melhores práticas de TypeScript para criar aplicações robustas e fáceis de manter.",
    conteudo: `TypeScript se tornou essencial no desenvolvimento moderno de aplicações JavaScript. Veja as principais práticas para projetos escaláveis:

1. Use Tipos Estritos
Configure o tsconfig.json com strict: true para pegar erros em tempo de compilação:

{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}

2. Crie Interfaces e Types Reutilizáveis
Organize seus tipos em arquivos dedicados:

// types/user.ts
export interface User {
  id: string;
  name: string;
  email: string;
}

3. Evite 'any'
O tipo 'any' anula os benefícios do TypeScript. Use 'unknown' quando não souber o tipo:

function processar(data: unknown) {
  if (typeof data === 'string') {
    return data.toUpperCase();
  }
}

4. Use Utility Types
TypeScript oferece tipos utilitários poderosos como Partial, Pick, Omit:

type UserUpdate = Partial<User>;
type UserCredentials = Pick<User, 'email' | 'password'>;

5. Generics para Reutilização
Crie funções e componentes flexíveis com generics:

function primeiroItem<T>(array: T[]): T | undefined {
  return array[0];
}

Seguindo essas práticas, você terá código mais seguro e manutenível!`
  },
  {
    titulo: "SEO Moderno: Otimizando Aplicações Next.js",
    slug: "seo-moderno-otimizando-aplicacoes-nextjs",
    autor: "Ana Costa",
    dataPublicacao: "2026-01-28",
    descricao: "Guia completo sobre como otimizar o SEO de suas aplicações Next.js usando as melhores práticas atuais.",
    conteudo: `SEO (Search Engine Optimization) é crucial para o sucesso de qualquer aplicação web. O Next.js oferece ferramentas poderosas para otimização:

1. Metadata API
Use a função generateMetadata para criar metadados dinâmicos:

export async function generateMetadata({ params }) {
  const produto = await getProduto(params.id);
  
  return {
    title: produto.nome,
    description: produto.descricao,
    openGraph: {
      images: [produto.imagem],
    },
  };
}

2. Sitemap Automático
Crie um sitemap.xml dinâmico:

export default async function sitemap() {
  const produtos = await getProdutos();
  
  return produtos.map((produto) => ({
    url: \`https://seusite.com/produtos/\${produto.slug}\`,
    lastModified: produto.updatedAt,
  }));
}

3. Structured Data (Schema.org)
Adicione dados estruturados para melhorar a compreensão dos mecanismos de busca:

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: artigo.titulo,
  author: artigo.autor,
  datePublished: artigo.dataPublicacao,
};

4. Otimização de Imagens
Use o componente Image do Next.js para lazy loading e otimização automática:

import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Descrição"
  width={800}
  height={600}
  priority
/>

5. Core Web Vitals
Monitore e otimize as métricas essenciais:
- LCP (Largest Contentful Paint) < 2.5s
- FID (First Input Delay) < 100ms
- CLS (Cumulative Layout Shift) < 0.1

Implementando essas técnicas, sua aplicação terá melhor visibilidade nos mecanismos de busca!`
  },
  {
    titulo: "Tailwind CSS: Guia Completo para Iniciantes",
    slug: "tailwind-css-guia-completo-iniciantes",
    autor: "Pedro Oliveira",
    dataPublicacao: "2026-01-27",
    descricao: "Aprenda Tailwind CSS do zero e descubra por que ele se tornou a escolha favorita de desenvolvedores.",
    conteudo: `Tailwind CSS revolucionou a forma como escrevemos estilos em aplicações web. Veja por que você deveria usá-lo:

1. Utility-First Approach
Em vez de criar classes CSS customizadas, você compõe designs usando classes utilitárias:

<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Botão
</button>

2. Responsividade Facilitada
Adicione prefixos para diferentes breakpoints:

<div class="w-full md:w-1/2 lg:w-1/3">
  Responsivo!
</div>

3. Dark Mode Nativo
Suporte integrado para tema escuro:

<div class="bg-white dark:bg-gray-800">
  Conteúdo
</div>

4. Customização Total
Configure o tailwind.config.js para adaptar às suas necessidades:

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3490dc',
      },
    },
  },
}

5. Performance
Com PurgeCSS integrado, apenas as classes utilizadas são incluídas no CSS final, resultando em arquivos menores.

6. IntelliSense
Extensões para VS Code oferecem autocomplete e preview das classes.

Principais Vantagens:
- Desenvolvimento mais rápido
- Consistência no design
- Menos CSS customizado
- Manutenção simplificada

Experimente Tailwind CSS no seu próximo projeto e veja a diferença!`
  }
];

async function criarArtigo(artigo) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(artigo)
    });

    if (response.ok) {
      const data = await response.json();
      console.log(`✅ Artigo criado: ${artigo.titulo}`);
      return data;
    } else {
      console.error(`❌ Erro ao criar artigo: ${artigo.titulo}`, await response.text());
      return null;
    }
  } catch (error) {
    console.error(`❌ Erro de rede ao criar artigo: ${artigo.titulo}`, error.message);
    return null;
  }
}

async function popularArtigos() {
  console.log('🚀 Iniciando população do banco de dados...\n');
  
  for (const artigo of artigosExemplo) {
    await criarArtigo(artigo);
    // Pequeno delay para evitar sobrecarga da API
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n✨ Processo concluído!');
  console.log(`📊 Total de artigos: ${artigosExemplo.length}`);
  console.log('\n🌐 Acesse http://localhost:3000 para ver os artigos');
}

// Executar
popularArtigos();
