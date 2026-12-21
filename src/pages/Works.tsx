import { useState } from 'react';
import { works, type Text, type Work } from '../data/works';
import Modal from '../components/Modal';
import { useLang } from '../i18n/LangContext';

function Works() {
  const { tr, lang } = useLang();
  const [selected, setSelected] = useState<Work | null>(null);
  const L = (text: Text) => text[lang];

  return (
    <section id="works" className="wrap stack">
      <h2>{tr('プロジェクト', 'Projects')}</h2>
      <div className="rows">
        {works.filter((w) => w.short).map((w) => (
          <button key={w.id} className="work" onClick={() => setSelected(w)}>
            <span className="work-title">{L(w.title)}</span>
            <span className="work-short">{L(w.short!)}</span>
            <span className="tag mono">{w.tech}</span>
            <svg className="work-arrow" width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="#FF9A52" strokeWidth="1.8" aria-hidden="true"><path d="M1 1l6 6-6 6" /></svg>
          </button>
        ))}
      </div>
      <p className="others">
        {tr('そのほか：', 'Others: ')}
        {works.filter((w) => !w.short).map((w) => (
          <button key={w.id} className="link" onClick={() => setSelected(w)}>{L(w.title)}</button>
        ))}
      </p>
      <div className="btns">
        <a className="btn small" href="https://github.com/sutogo" target="_blank" rel="noopener noreferrer">{tr('GitHub でほかのアプリも見る', 'More apps on GitHub')}</a>
      </div>

      {selected && (
        <Modal label={L(selected.title)} onClose={() => setSelected(null)}>
          <h3>{L(selected.title)}</h3>
          <span className="tag mono">{selected.tech}</span>
          {selected.image && <img src={selected.image} alt="" />}
          <p>{L(selected.desc)}</p>
          {selected.story && (
            <dl>
              <dt>{tr('課題', 'Challenge')}</dt><dd>{L(selected.story.challenge)}</dd>
              <dt>{tr('取り組み', 'Approach')}</dt><dd>{L(selected.story.action)}</dd>
              <dt>{tr('成果', 'Outcome')}</dt><dd>{L(selected.story.result)}</dd>
            </dl>
          )}
          {selected.github && (
            <a className="btn" href={selected.github} target="_blank" rel="noopener noreferrer">{tr('GitHub で見る', 'View on GitHub')}</a>
          )}
        </Modal>
      )}
    </section>
  );
}

export default Works;
