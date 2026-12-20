import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function GoToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-teal-clinical"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
