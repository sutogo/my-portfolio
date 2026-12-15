import { Component, lazy, Suspense, type ReactNode } from 'react';
import { useLang } from '../i18n/LangContext';

// Three.js は重いので，文字を先に出してから読み込む
const KneeScene = lazy(() => import('../components/KneeScene'));
// WebGL2 が使えない環境では 3D を出さない（出すとページ全体が落ちる）
const hasWebGL = !!document.createElement('canvas').getContext('webgl2');

// 3D の読み込みに失敗しても，ページの文字は残す
class SceneBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function Home() {
  const { tr } = useLang();

  return (
    <section id="home" className="wrap hero">
      <div>
        <h1>
          {tr('コードで思考し，', 'Think in code,')}<br />
          <span className="accent">{tr('鉄で具現化する．', 'build with steel.')}</span>
        </h1>
        <p className="hero-lead">
          {tr('福岡工業大学大学院 情報システム工学専攻 M1', 'Master\'s student (M1), Fukuoka Institute of Technology')}<br />
          {tr(
            '人工膝関節にかかる力を測るシミュレータを開発しています．',
            'I build a simulator that measures the forces on an artificial knee joint.',
          )}
        </p>
        <div className="btns">
          <a href="#research" className="btn primary">{tr('研究を見る', 'See my research')}</a>
          <a href="#contact" className="btn">{tr('連絡する', 'Contact')}</a>
        </div>
      </div>
      {hasWebGL && (
        <SceneBoundary>
          <div className="scene">
            <Suspense fallback={null}><KneeScene /></Suspense>
            <span className="scene-cap">{tr('膝関節の 3D モデル', '3D model of a knee joint')}</span>
          </div>
        </SceneBoundary>
      )}
    </section>
  );
}

export default Home;
