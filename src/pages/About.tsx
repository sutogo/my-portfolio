import { Fragment } from 'react';
import { useLang } from '../i18n/LangContext';

const START = 2015;
const END = 2029;
// [年, 月] の月初を，年表の左端からの % に直す
const pos = (y: number, m: number) => ((y + (m - 1) / 12 - START) / (END - START)) * 100;

type YM = [number, number];
type Row = { name: string; sub: string; from: YM; to: YM; color: string; note?: string[]; events?: YM[] };

const ICONS = [
  <path d="M4 26h28M8 26V14h6v12M14 18h8M22 10h6v16M25 6v4" />,
  <><path d="M18 4v6M18 26v6M4 18h6M26 18h6M8 8l4 4M24 24l4 4M28 8l-4 4M8 28l4-4" /><circle cx="18" cy="18" r="6" /></>,
  <><rect x="4" y="8" width="18" height="14" rx="2" /><path d="M9 14l3 3-3 3M14 20h4M26 12h6v14h-14v-4" /></>,
];

// 棒の期間を文字でも示す．to は翌月なので 1 か月戻す
const period = ([y1, m1]: YM, [y2, m2]: YM) => `${y1}.${m1}–${m2 === 1 ? `${y2 - 1}.12` : `${y2}.${m2 - 1}`}`;

function About() {
  const { tr } = useLang();
  const today = new Date();
  const now = Math.min(pos(today.getFullYear(), today.getMonth() + 1), 100);

  const strengths = [
    [tr('測る', 'Measure'), tr(
      <>三次元測定機の自動測定で，検査工数を月 <b className="mono accent">280→120</b> 時間に</>,
      <>Automated CMM measurement, cutting inspection work from <b className="mono accent">280 to 120</b> hours a month</>,
    )],
    [tr('立ち上げる', 'Launch'), tr(
      'ドローン事業の対馬事務所を立ち上げ，運航を手順書に',
      'Helped launch a drone operations office in Tsushima and wrote its flight procedures',
    )],
    [tr('作る', 'Build'), tr(
      'センサを組み込む機構から C# の計測アプリまで一貫して',
      'From sensor-embedding mechanisms to a measurement app in C#',
    )],
  ];

  // to は「終わった月の翌月」を書く（棒の右端が月末にそろう）
  const career: Row[] = [
    { name: tr('工業高校 自動車科', 'Technical high school'), sub: tr('三輪バギーを製作', 'Built a three-wheel buggy'), from: [2015, 4], to: [2018, 4], color: '#8C4A20' },
    {
      name: tr('アドヴィックス', 'ADVICS'), sub: tr('ブレーキ部品の機械検査', 'Brake parts inspection'), from: [2018, 4], to: [2020, 6], color: '#A4561F',
      note: tr(['QC サークル サブリーダー', '新規ライン 10 以上の立ち上げ'], ['QC circle sub-leader', 'Launch of 10+ new production lines']),
    },
    {
      name: tr('トラジェクトリー', 'Trajectory'), sub: tr('対馬事務所の立ち上げ', 'Launch of the Tsushima office'), from: [2021, 3], to: [2021, 7], color: '#BC6322',
      note: tr(['運航マニュアル作成', '補助金申請・機体登録'], ['Flight manuals', 'Grant applications, aircraft registration']),
    },
    {
      name: tr('短期大学部', 'Junior college'), sub: tr('学長賞・EV チーム創設', 'President\'s Award, founded EV team'), from: [2022, 4], to: [2024, 4], color: '#D46F26',
      note: tr(['FIT隊 幹部', 'Global Student Lounge', '副リーダー'], ['Student PR team exec', 'Global Student', 'Lounge vice leader']),
    },
    { name: tr('情報工学部', 'Undergraduate'), sub: tr('TKA 計測の研究', 'Research on TKA measurement'), from: [2024, 4], to: [2026, 4], color: '#EA7B2C', events: [[2024, 12], [2026, 3]] },
    { name: tr('大学院', 'Graduate school'), sub: tr('シミュレータ開発', 'Simulator development'), from: [2026, 4], to: [2028, 4], color: '#FF8A3D', events: [[2026, 7], [2026, 12]] },
  ];

  // [年月, 学会名, 題目]．題目は各予稿・ポスターの表題のとおり（国際学会は英語のまま）
  const events: [string, string, string?][] = [
    ['2024', tr('ICBME 2024（シンガポール）FIT-Tech プログラムで参加', 'ICBME 2024 (Singapore), attended as a FIT-Tech program member')],
    ['2026.03', tr('日本機械学会九州支部 九州学生会第57回学生員卒業研究発表講演会（優秀講演賞）', 'JSME Kyushu Branch, 57th Student Graduation Research Conference (Outstanding Presentation Award)'),
      tr('「PS型全人工膝関節置換術における脛骨大腿・膝蓋大腿関節荷重の同時動的計測システムの開発」', '"Development of a Simultaneous Dynamic Measurement System for Tibiofemoral and Patellofemoral Joint Loads in Posterior-Stabilized Total Knee Arthroplasty"')],
    ['2026.07', tr('WCB 2026（バンクーバー）ポスター発表', 'WCB 2026 (Vancouver), poster presentation'),
      '"Intraoperative Sensor-Based System for Simultaneous Dynamic Evaluation of Tibiofemoral and Patellofemoral Joint Balance in Total Knee Arthroplasty"'],
    ['2026.12', tr('ICBME 2026（シンガポール）ポスター発表', 'ICBME 2026 (Singapore), poster presentation'),
      '"Development of a Simulator for Simultaneous, Dynamic Measurement of Tibiofemoral and Patellofemoral Joint Loads in Posterior-Stabilized Total Knee Arthroplasty"'],
  ];

  return (
    <section id="about" className="wrap stack">
      <h2>About me</h2>
      <p className="statement">
        {tr('「現場の痛み」を知っているからこそ，', 'Because I know the pain of the shop floor, ')}
        <span className="accent">{tr('作れるシステムがある．', 'I can build systems that help.')}</span>
      </p>
      <div className="cols3">
        {strengths.map(([title, text], i) => (
          <div className="strength" key={i}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#FF8A3D" strokeWidth="1.6" aria-hidden="true">{ICONS[i]}</svg>
            <div><h3>{title}</h3><p>{text}</p></div>
          </div>
        ))}
      </div>

      <div className="between career-head">
        <h3>{tr('経歴', 'Career')}</h3>
        <span className="mono dim">2015 — 2028</span>
      </div>
      <div className="gantt">
        <div className="gantt-row axis" aria-hidden="true">
          <div />
          <div className="track">
            {[2015, 2017, 2019, 2021, 2023, 2025, 2027].map((y) => (
              <span key={y} className="mono" style={{ left: `${pos(y, 1)}%` }}>{y}</span>
            ))}
          </div>
        </div>
        {career.map((r) => {
          const a = pos(...r.from);
          const b = pos(...r.to);
          const done = Math.max(a, Math.min(b, now));
          return (
            <div className="gantt-row" key={r.from.join()}>
              <div>
                <div className="gantt-name">{r.name}</div>
                <div className="gantt-sub">{r.sub}</div>
                <div className="gantt-sub mono">{period(r.from, r.to)}{b > now && tr("（予定）", " (expected)")}</div>
              </div>
              <div className="track">
                <span className="now" style={{ left: `${now}%` }} />
                <span className="bar" style={{ left: `${a}%`, width: `${done - a}%`, background: r.color }} />
                {b > now && (
                  <>
                    <span className="bar rest" style={{ left: `${done}%`, width: `${b - done}%` }} />
                    <span className="now-label accent" style={{ left: `${now}%` }}>{tr('現在', 'Now')}</span>
                  </>
                )}
                {r.events?.map((e) => <span className="dia" key={e.join()} style={{ left: `${pos(...e)}%` }} />)}
                {r.note && (
                  <div className="note" style={{ left: `calc(${b}% + 10px)` }}>
                    {r.note.map((n) => <Fragment key={n}>{n}<br /></Fragment>)}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <ul className="events">
        {events.map(([date, text, title]) => (
          <li key={date}><span className="dia" /><span className="mono dim">{date}</span><span>{text}{title && <small className="event-title">{title}</small>}</span></li>
        ))}
      </ul>
    </section>
  );
}

export default About;
