import React, { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setQuery, setPage, fetchSearch } from './searchSlice';
import DebouncedInput from '../../components/DebouncedInput';
import Pagination from '../../components/Pagination';
import { Link } from 'react-router-dom';

export default function SearchPage() {
  const dispatch = useAppDispatch();
  const { query, page, items, loading, pagination } = useAppSelector(s => s.search);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    dispatch(fetchSearch({ query, page, signal: controller.signal }));

    return () => controller.abort();
  }, [query, page, dispatch]);

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Anime Search</h1>
      <DebouncedInput value={query} onChange={(v) => dispatch(setQuery(v))} placeholder="Type anime title..." />
      {loading && <p>Loading…</p>}
      {!loading && items.length === 0 && <p>No results found.</p>}
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1rem' }}>
        {items.map(item => (
          <Link to={`/anime/${item.mal_id}`} key={item.mal_id} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src={item.images?.jpg?.image_url} alt={item.title} style={{ width: '100%', borderRadius: '8px' }} />
            <h3>{item.title}</h3>
          </Link>
        ))}
      </div>
      <Pagination
        current={pagination?.current_page ?? page}
        last={pagination?.last_visible_page ?? 1}
        onChange={(p) => dispatch(setPage(p))}
      />
    </div>
  );
}
