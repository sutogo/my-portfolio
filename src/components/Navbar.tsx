import { useState } from 'react';
import { useLang } from '../i18n/LangContext';

function Navbar() {
  const { lang, toggleLang, tr } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    ['about', 'About'],
    ['research', tr('研究', 'Research')],
    ['works', tr('プロジェクト', 'Projects')],
    ['skills', tr('スキル・資格', 'Skills')],
    ['contact', tr('連絡先', 'Contact')],
  ];

  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#home" className="brand">
          渡嘉敷 浩祐 <span className="mono">Kosuke Tokashiki</span>
        </a>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <button className="chip-btn mono" onClick={toggleLang} aria-label={tr('Switch to English', '日本語に切り替える')}>
          {lang === 'ja' ? 'EN' : 'JA'}
        </button>
        <button
          className="chip-btn menu-btn"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav"
        >
          {open ? tr('閉じる', 'Close') : tr('メニュー', 'Menu')}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
