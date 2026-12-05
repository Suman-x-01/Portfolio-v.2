import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    const changed = prev.current !== pathname;
    prev.current = pathname;
    const behavior = changed ? 'instant' : 'smooth';
    const t = setTimeout(() => {
      const el = hash && document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }, 60);
    return () => clearTimeout(t);
  }, [pathname, hash, key]);
  return null;
}