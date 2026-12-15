import { useEffect, useRef, type ReactNode } from 'react';
import { useLang } from '../i18n/LangContext';

// 表示しているあいだだけマウントする．Esc とフォーカスの閉じ込めは <dialog> に任せる
function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { tr } = useLang();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={label}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
    >
      <div className="modal-in">
        <button className="chip-btn modal-close" onClick={() => ref.current?.close()}>{tr('閉じる', 'Close')}</button>
        {children}
      </div>
    </dialog>
  );
}

export default Modal;
