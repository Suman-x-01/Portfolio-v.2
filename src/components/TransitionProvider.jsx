import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Ctx = createContext(() => {});
export const useGo = () => useContext(Ctx);

export default function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('idle');
  const busy = useRef(false);

  const go = useCallback(to => {
    if (busy.current) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { navigate(to); return; }
    busy.current = true;
    setPhase('in');                       // mist fills the screen
    setTimeout(() => {
      navigate(to);                       // switch page while covered
      setTimeout(() => setPhase('out'), 300);   // mist clears
      setTimeout(() => { setPhase('idle'); busy.current = false; }, 1500);
    }, 900);
  }, [navigate]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div className={'mist ' + phase} aria-hidden="true"><i /><i /><i /></div>
    </Ctx.Provider>
  );
}