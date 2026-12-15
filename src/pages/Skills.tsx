import { useLang } from '../i18n/LangContext';

const MAX_YEARS = 6;

function Skills() {
  const { tr } = useLang();

  // 年数は 2026 年時点．0.5 は「1年未満」，null は年数を出さない
  const groups: [string, [string, number | null][]][] = [
    [tr('ハードウェア・計測', 'Hardware & measurement'), [
      [tr('機械検査', 'Mechanical inspection'), 6],
      [tr('金属加工（旋盤・溶接・フライス・レーザー）', 'Metalworking (lathe, welding, milling, laser)'), 5],
      [tr('3D CAD（SolidWorks・CATIA V5）', '3D CAD (SolidWorks, CATIA V5)'), 3],
      [tr('生産設備の保守・保全', 'Production equipment maintenance'), null],
    ]],
    [tr('ソフトウェア・組込み', 'Software & embedded'), [
      [tr('C#（.NET 8.0・Unity）', 'C# (.NET 8.0, Unity)'), 3],
      [tr('MATLAB（Simulink）', 'MATLAB (Simulink)'), 4],
      ['Java', 4],
      ['Python', 3],
      [tr('組込み（Arduino・ESP32）', 'Embedded (Arduino, ESP32)'), 3],
      ['Git / GitHub', 3],
      ['Docker', 2],
    ]],
    ['Web', [['HTML / CSS', 3], ['React', 1], ['TypeScript', 1], ['Ruby / Rails', 1], ['PHP', 0.5]]],
  ];
  const years = (n: number) => (n < 1 ? tr('1年未満', '< 1 yr') : tr(`${n}年`, `${n} yr`));

  const process = tr(
    ['品質保証・検査プロセス構築', 'QC・初期流動管理', '工程改善・自動化', '業務標準化・ドキュメント作成'],
    ['Quality assurance & inspection process', 'QC & initial production control', 'Process improvement & automation', 'Standardization & documentation'],
  );
  const ai = tr(['仕様を自分で決める', 'AI と実装', '点検して確かめる'], ['Define the spec myself', 'Implement with AI', 'Review and verify']);
  const certs = tr(
    ['機械検査技能士 2級', '機械保全技能士 2級', '品質管理検定 3級', '陸上特殊無線技士 2級', '普通自動車第一種免許', '大型自動二輪車免許'],
    ['Machine Inspection, Skilled Worker Grade 2', 'Machine Maintenance, Skilled Worker Grade 2', 'Quality Control Examination Grade 3', 'Land Special Radio Operator Class 2', 'Driver\'s license (car)', 'Driver\'s license (large motorcycle)'],
  );

  return (
    <section id="skills" className="wrap stack">
      <div className="between">
        <h2>{tr('スキル・資格', 'Skills & certifications')}</h2>
        <span className="legend dim"><span className="meter-key" />{tr('経験年数（2026 年時点，最大 6 年）', 'Years of experience (as of 2026, max 6)')}</span>
      </div>
      <div className="cols3">
        {groups.map(([title, skills]) => (
          <div key={title}>
            <h3 className="label">{title}</h3>
            <ul className="skills">
              {skills.map(([name, n]) => (
                <li key={name}>
                  <span>{name}</span>
                  {n !== null && <><span className="meter"><span style={{ width: `${(n / MAX_YEARS) * 100}%` }} /></span><span className="mono dim">{years(n)}</span></>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="cols2">
        <div>
          <h3 className="label">{tr('業務プロセス', 'Work processes')}</h3>
          <ul className="pills">{process.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div>
          <h3 className="label">{tr('生成AIとの開発', 'Developing with generative AI')}</h3>
          <ol className="flow">{ai.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>
      </div>
      <div>
        <h3 className="label">{tr('保有資格・免許', 'Certifications & licenses')}</h3>
        <ul className="certs">{certs.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  );
}

export default Skills;
