import { useEffect, useRef } from 'react';
import { name } from './ribbon.js';

export default function Dialog({ title, w, ok, wide, onClose, onOk, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} className={`w-dialog ${wide ? 'w-wide' : ''}`} aria-label={title} onClose={onClose}>
      <form method="dialog" onSubmit={e => { e.preventDefault(); if (onOk?.() !== false) ref.current.close(); }}>
        <div className="border-b border-slate-200 px-4 py-2.5 text-sm font-semibold">{title}</div>
        <div className="space-y-3 p-4">{children}</div>
        <div className="flex justify-end gap-2 border-t border-slate-200 p-3">
          <button type="submit" className="btn-primary px-5 py-1.5">{ok || 'OK'}</button>
          {onOk && <button type="button" className="btn-secondary px-4 py-1.5" onClick={() => ref.current.close()}>{name('cancel', w)}</button>}
        </div>
      </form>
    </dialog>
  );
}
