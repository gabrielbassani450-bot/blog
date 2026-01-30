import { Artigo } from "@/types/artigo";

const API_URL = "https://crudcrud.com/api/f8ef1a7fc5de4ff0ae2053470798d28f/artigos";

export async function getArtigos(): Promise<Artigo[]> {
  try {
    const res = await fetch(API_URL, {
      next: { revalidate: 60 } // Revalida a cada 60 segundos
    });
    
    if (!res.ok) {
      throw new Error('Falha ao buscar artigos');
    }
    
    return res.json();
  } catch (error) {
    console.error('Erro ao buscar artigos:', error);
    return [];
  }
}

export async function getArtigoPorSlug(slug: string): Promise<Artigo | null> {
  try {
    const artigos = await getArtigos();
    return artigos.find((artigo) => artigo.slug === slug) || null;
  } catch (error) {
    console.error('Erro ao buscar artigo:', error);
    return null;
  }
}
