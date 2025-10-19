export async function searchAnime(query: string, page = 1, signal?: AbortSignal) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  params.set('page', String(page));

  const url = `https://api.jikan.moe/v4/anime?${params.toString()}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export async function getAnimeById(id: string, signal?: AbortSignal) {
  const url = `https://api.jikan.moe/v4/anime/${id}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}
