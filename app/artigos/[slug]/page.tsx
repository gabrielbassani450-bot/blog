import { notFound } from "next/navigation";
import Link from "next/link";
import { getArtigos, getArtigoPorSlug } from "@/lib/api";
import { formatarData } from "@/lib/utils";
import type { Metadata } from "next";

// Gera os parâmetros estáticos para SSG
export async function generateStaticParams() {
  const artigos = await getArtigos();
  
  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

// Gera metadados dinâmicos para SEO
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await getArtigoPorSlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
    };
  }

  return {
    title: `${artigo.titulo} | Blog`,
    description: artigo.descricao,
    openGraph: {
      title: artigo.titulo,
      description: artigo.descricao,
      type: "article",
      publishedTime: artigo.dataPublicacao,
      authors: [artigo.autor],
    },
    twitter: {
      card: "summary_large_image",
      title: artigo.titulo,
      description: artigo.descricao,
    },
  };
}

// Força revalidação a cada 60 segundos
export const revalidate = 60;

export default async function ArtigoPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const artigo = await getArtigoPorSlug(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Botão voltar */}
        <Link 
          href="/"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-8 font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar para o blog
        </Link>

        {/* Conteúdo do artigo */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 md:p-12">
          <header className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {artigo.titulo}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{artigo.autor}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                <time dateTime={artigo.dataPublicacao}>
                  {formatarData(artigo.dataPublicacao)}
                </time>
              </div>
            </div>
          </header>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 font-medium">
              {artigo.descricao}
            </p>
            
            <div className="text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap">
              {artigo.conteudo}
            </div>
          </div>
        </div>

        {/* Navegação inferior */}
        <div className="mt-8 text-center">
          <Link 
            href="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            Ver todos os artigos
          </Link>
        </div>
      </article>
    </div>
  );
}
