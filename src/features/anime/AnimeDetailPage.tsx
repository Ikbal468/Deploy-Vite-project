import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAnimeById } from '../../api/jikan';

export default function AnimeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const controllerRef = useRef<AbortController | null>(null);
  const [state, setState] = useState({ loading: true, data: null as any, error: null as string | null });

  useEffect(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    getAnimeById(id!, controller.signal)
      .then(d => setState({ loading: false, data: d.data, error: null }))
      .catch(err => {
        if (err.name !== 'AbortError') setState({ loading: false, data: null, error: err.message });
      });

    return () => controller.abort();
  }, [id]);

  if (state.loading) return <p>Loading…</p>;
  if (state.error) return <p>Error: {state.error}</p>;

  const anime = state.data;
  return (
    <div style={{ padding: '1rem' }}>
      <h1>{anime.title}</h1>
      <img src={anime.images?.jpg?.image_url} alt={anime.title} style={{ borderRadius: '8px', maxWidth: '300px' }} />
      <p>{anime.synopsis}</p>
      <p><b>Episodes:</b> {anime.episodes}</p>
      <p><b>Score:</b> {anime.score}</p>
    </div>
  );
}
