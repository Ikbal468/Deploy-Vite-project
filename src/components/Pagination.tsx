import React from 'react';

export default function Pagination({
  current = 1,
  last = 1,
  onChange
}: {
  current?: number;
  last?: number;
  onChange: (p: number) => void;
}) {
  return (
    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
      <button disabled={current <= 1} onClick={() => onChange(current - 1)}>Prev</button>
      <span>{current} / {last}</span>
      <button disabled={current >= last} onClick={() => onChange(current + 1)}>Next</button>
    </div>
  );
}
