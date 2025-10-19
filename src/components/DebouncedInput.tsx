import React, { useEffect, useState } from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  delay?: number;
  placeholder?: string;
}

export default function DebouncedInput({ value, onChange, delay = 250, placeholder }: Props) {
  const [local, setLocal] = useState(value);

  useEffect(() => setLocal(value), [value]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (local !== value) onChange(local);
    }, delay);
    return () => clearTimeout(t);
  }, [local, delay, onChange, value]);

  return (
    <input
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      placeholder={placeholder}
      style={{ padding: '0.5rem', width: '100%', marginBottom: '1rem' }}
    />
  );
}
