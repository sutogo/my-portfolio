import type { ReactNode } from 'react';
import { useLang } from '../i18n/LangContext';

const DASH = { dash: '6 4', dashdot: '7 3 2 3', dot: '2 3' };

function Key({ color, dash, children }: { color: string; dash?: keyof typeof DASH; children: ReactNode }) {
  return (
    <span className="key">
      <svg width="28" height="8" aria-hidden="true"><path d="M1 4h26" stroke={color} strokeWidth="2.5" strokeDasharray={dash && DASH[dash]} /></svg>
      {children}
    </span>
  );
}

const Arrow = () => (
  <svg className="arrow" width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="#FF8A3D" strokeWidth="1.6" aria-hidden="true"><path d="M1 6h17M13 1l5 5-5 5" /></svg>
);

// 膝蓋骨の試し部品の断面．改良前はねじの頭が骨側へ突き出し，改良後は低頭ねじを関節側から締める
function TrialSection({ improved }: { improved?: boolean }) {
  const { tr } = useLang();
  const id = improved ? 'bone-b' : 'bone-a';
  return (
    <svg viewBox="8 20 282 156" aria-hidden="true">
      <defs>
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#2B211B" /><path d="M0 0V6" stroke="#8A6F58" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x="10" y="138" width="210" height="36" fill={`url(#${id})`} />
      <path d="M20 92 Q115 34 210 92 Z" fill="#6B645C" stroke="#A39E98" />
      <rect x="60" y="92" width="110" height="16" rx="2" fill="#8E8A86" stroke="#FF8A3D" strokeWidth="1.5" />
      <path d="M20 108h190v14h-10v16h-10v-16H40v16H30v-16H20z" fill="#857D72" />
      {improved ? (
        <><rect x="61" y="84" width="22" height="7" rx="1.5" fill="#FFD2B0" /><rect x="69" y="91" width="6" height="15" fill="#FFD2B0" /><rect x="63" y="102" width="18" height="6" fill="#FFB07A" /></>
      ) : (
        <>
          <rect x="69" y="96" width="6" height="30" fill="#C9C4BE" />
          <rect x="59" y="126" width="26" height="18" rx="2" fill="#C9C4BE" stroke="#F0524A" strokeWidth="2" />
          <path d="M49 132l46 18M95 132l-46 18" stroke="#F0524A" strokeWidth="2.5" />
        </>
      )}
      <g fontSize="13" fill="#CFCAC4">
        <text x="10" y="32">{tr('↑ 関節面（大腿骨側）', '↑ Joint side (femur)')}</text>
        <text x="226" y="76">{tr('試し部品', 'Trial')}</text>
        <text x="226" y="104" fill="#FF9A52">{tr('センサ', 'Sensor')}</text>
        <text x="226" y="160">{tr('生体骨', 'Bone')}</text>
      </g>
    </svg>
  );
}

function PlotSketch({ continuous }: { continuous?: boolean }) {
  const { tr } = useLang();
  return (
    <svg viewBox="10 26 220 140" aria-hidden="true">
      <path d="M20 140H220M20 140V36" stroke="#4A443D" />
      {continuous ? (
        <path d="M30 122C70 116 90 112 120 100S180 72 208 56" fill="none" stroke="#FF8A3D" strokeWidth="2.2" />
      ) : (
        [[40, 120], [62, 112], [84, 116], [106, 100], [128, 94], [150, 82], [172, 76], [194, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#C8692A" />)
      )}
      <text x="220" y="158" textAnchor="end" fontSize="11" fill="#A39E98">{tr('屈曲角度', 'Flexion angle')}</text>
    </svg>
  );
}

function Idea({ title, label, before, after }: { title: string; label: string; before: ReactNode; after: ReactNode }) {
  return (
    <div>
      <h3>{title}</h3>
      <div className="idea" role="group" aria-label={label}>
        <div>{before}</div>
        <Arrow />
        <div>{after}</div>
      </div>
    </div>
  );
}

function Research() {
  const { tr } = useLang();

  const tfj = [
    ['tfj_ap', tr('前後方向', 'Anteroposterior'), tr('↑ 後方　↓ 前方', '↑ posterior  ↓ anterior'), tr('外側が硬いと，後方へ偏る', 'A stiffer lateral side shifts the load posteriorly')],
    ['tfj_ml', tr('内外側方向', 'Mediolateral'), tr('↑ 内側　↓ 外側', '↑ medial  ↓ lateral'), tr('外側が硬いと，外側へ偏る', 'A stiffer lateral side shifts the load laterally')],
  ];
  const pfj = [
    ['pfj_ml', tr('内外のせん断', 'Mediolateral shear'), tr('↑ 内側　↓ 外側', '↑ medial  ↓ lateral'), tr('曲げるほど外側へ向かう', 'Turns lateral with flexion')],
    ['pfj_pd', tr('上下のせん断', 'Proximodistal shear'), tr('↑ 近位　↓ 遠位', '↑ proximal  ↓ distal'), tr('同じ角度でも屈曲と伸展で違う', 'Differs between flexion and extension')],
    ['pfj_comp', tr('圧縮', 'Compression'), tr('＋が圧縮', '+ is compression'), tr('深く曲げると負になる', 'Turns negative in deep flexion')],
  ];

  const parts = [
    ['1', tr('膝の模型', 'Knee model'), tr('CT 画像から 3D プリント．試し部品にセンサ', '3D-printed from CT images, with sensors in the trial parts')],
    ['2', tr('筋と靱帯のばね', 'Muscle and ligament springs'), tr('交換して靱帯の硬さの左右差をつくる', 'Swapped to make one side\'s ligament stiffer')],
    ['3', tr('モーター・滑車・糸', 'Motor, pulleys, and line'), tr('大腿骨を引いて 0–90° を屈伸', 'Pull the femur through 0–90° of flexion')],
    ['4', tr('信号調整器', 'Signal conditioners'), tr('2つのセンサの信号を増幅して PC へ', 'Amplify both sensor signals for the PC')],
    ['5', tr('計測ソフト', 'Measurement software'), tr('2つの関節の力を矢印で表示し，映像と同時に記録', 'Shows both joint forces as arrows and records them with video')],
  ];
  const marks = [['27%', '57%'], ['19%', '30%'], ['58%', '55%'], ['3%', '48%']];

  const known = [
    [tr('靱帯の左右差は，TFJ の荷重に表れる', 'Ligament imbalance shows up in the TFJ load'),
      tr('外側が硬い条件では，内側が硬い条件より後方へ 0.3–0.9 N，外側へ 0.2–0.7 N 偏った', 'With a stiffer lateral side, the load shifted 0.3–0.9 N posteriorly and 0.2–0.7 N laterally compared with a stiffer medial side')],
    [tr('曲げるときと伸ばすときで，力が違う', 'Bending and straightening give different forces'),
      tr('同じ角度でも TFJ で最大 1.1 N，PFJ で最大 3.1 N の差．膝を止めて測ると見落とす', 'Up to 1.1 N (TFJ) and 3.1 N (PFJ) apart at the same angle, which is missed when the knee is held still')],
    [tr('2つの関節の力を，動かしながら同時に測れる', 'Both joints can be measured together, in motion'),
      tr('0–90° の屈伸 20 回で，ばらつき（SD）は 99% の角度で 0.2 N 以下', 'Over 20 cycles of 0–90°, the SD was 0.2 N or less at 99% of angles')],
  ];
  const gaps = [
    [tr('測った値はどこまで正しいか', 'How accurate are the values?'), tr('大きさの分かっている荷重では，まだ確かめていない', 'Not yet checked against known loads'),
      tr('分銅で既知の荷重をかけ，計測の正しさを確かめる', 'Apply known loads with weights to verify accuracy')],
    [tr('靱帯の左右差は PFJ にも影響するか', 'Does ligament imbalance affect the PFJ?'), tr('今回の条件では，PFJ に一貫した変化は見られなかった', 'No consistent change in the PFJ under these conditions'),
      tr('膝蓋骨側のばねの条件も変えて測る', 'Vary the springs on the kneecap side as well')],
    [tr('深く曲げると PFJ の圧縮力が負になる理由', 'Why PFJ compression turns negative in deep flexion'), tr('約 68° から．腱の人工靱帯と大腿骨の接触が候補', 'From about 68°. Contact between the artificial tendon and the femur is a candidate'),
      tr('接触の影響を切り分け，原因を特定する', 'Isolate the effect of contact and find the cause')],
    [tr('ばねの付け直しで，結果は変わらないか', 'Do results hold after refitting the springs?'), tr('各条件の組み立ては 1 回だけ', 'Each condition was assembled only once'),
      tr('組み直して測り，再現性を確かめる', 'Reassemble and measure again to check repeatability')],
  ];

  return (
    <section id="research" className="wrap stack research">
      <div>
        <h2>{tr('人工膝関節全置換術中に，2つの関節にかかる力を同時に測るために', 'Measuring the forces on two knee joints at once, for total knee replacement surgery')}</h2>
        <p>{tr('手術では靱帯の張り具合を医師が手の感覚で調整している．その判断を数値で支えるための計測シミュレータ．', 'Surgeons adjust ligament tension by feel. This simulator is a step toward supporting that judgment with numbers.')}</p>
        <p className="dim gloss">
          {tr(
            'TFJ（脛骨大腿関節）：すねの骨と太ももの骨の関節　／　PFJ（膝蓋大腿関節）：膝のお皿と太ももの骨の関節',
            'TFJ (tibiofemoral joint): between the shin and thigh bones / PFJ (patellofemoral joint): between the kneecap and thigh bone',
          )}
        </p>
      </div>

      <div className="r-top">
        <div className="card sensors">
          <div className="knee">
            <img src="/research/knee_side.jpg" width="870" height="900" alt={tr('膝の模型を横から見た写真．膝蓋骨と脛骨インサートにセンサを内蔵している', 'Side view of the knee model, with sensors inside the patella and the tibial insert')} />
            <span className="pin mono" style={{ left: '20%', top: '41%' }}>PFJ</span>
            <span className="pin mono" style={{ left: '52%', top: '70%' }}>TFJ</span>
          </div>
          <div className="sensor-list">
            <figure>
              <img src="/research/sensor_pfj.jpg" width="320" height="320" alt={tr('膝蓋骨の試し部品に組み込んだ PFJ センサ', 'PFJ sensor built into the patellar trial')} />
              <figcaption>{tr('PFJ センサ', 'PFJ sensor')}<small>{tr('膝蓋骨の試し部品', 'Patellar trial')}</small><small className="accent">{tr('3方向の力', '3-axis force')}</small></figcaption>
            </figure>
            <figure>
              <img src="/research/sensor_tfj.jpg" width="876" height="651" alt={tr('脛骨インサートに組み込んだ TFJ センサ', 'TFJ sensor built into the tibial insert')} />
              <figcaption>{tr('TFJ センサ', 'TFJ sensor')}<small>{tr('脛骨インサート', 'Tibial insert')}</small><small className="accent">{tr('荷重バランス', 'Load balance')}</small></figcaption>
            </figure>
          </div>
        </div>
        <dl className="metrics">
          <div><dt>{tr('20 回くり返したときのばらつき（SD，99% の角度で）', 'Spread over 20 repeated cycles (SD, at 99% of angles)')}</dt><dd>≤ 0.2 N</dd></div>
          <div><dt>{tr('靱帯の硬さの左右差で，TFJ の荷重が後方へ偏った量', 'Posterior shift of the TFJ load caused by ligament imbalance')}</dt><dd>0.3–0.9 N</dd></div>
          <div><dt>{tr('国際学会発表', 'International conference posters')}</dt><dd>{tr('2 件', '2')}</dd></div>
        </dl>
      </div>

      <figure className="card">
        <div className="between">
          <figcaption>{tr('屈曲中の TFJ にかかる2方向の力', 'Forces on the TFJ in two directions during flexion')}<small>{tr('靱帯ばね 5 条件（ICBME 2026）', 'Five ligament spring conditions (ICBME 2026)')}</small></figcaption>
          <div className="keys">
            <div><span>{tr('内側が硬い', 'Stiffer medial')}</span><Key color="#6EA8FF">0.62 / 0.39</Key><Key color="#3DDBA4">0.31 / 0.21</Key></div>
            <div><span>{tr('外側が硬い', 'Stiffer lateral')}</span><Key color="#FF8A3D" dash="dashdot">0.17 / 0.39</Key><Key color="#DE85E6" dash="dashdot">0.31 / 0.78</Key></div>
            <div><span>{tr('基準', 'Baseline')}</span><Key color="#FFFFFF" dash="dot">0.31 / 0.39</Key></div>
            <p className="dim">{tr('数値は靱帯ばねの硬さ：内側（MCL）/ 外側（LCL）[N/mm]', 'Values: spring stiffness, medial (MCL) / lateral (LCL) [N/mm]')}</p>
          </div>
        </div>
        <div className="cols2">
          {tfj.map(([file, title, dir, point]) => (
            <figure key={file}>
              <figcaption>{title}<small>{dir}</small></figcaption>
              <p className="takeaway">{point}</p>
              <img src={`/research/${file}.svg`} width="414" height="227" loading="lazy" alt={tr(`${title}の荷重と屈曲角度のグラフ`, `${title} load against flexion angle`)} />
            </figure>
          ))}
        </div>
      </figure>

      <figure className="card">
        <div className="between">
          <figcaption>{tr('PFJ にかかる3方向の力', 'Forces on the PFJ in three directions')}<small>{tr('基準の靱帯ばね，20 回の平均（ICBME 2026）', 'Baseline springs, mean of 20 cycles (ICBME 2026)')}</small></figcaption>
          <div className="key-line"><Key color="#FFFFFF">{tr('屈曲', 'Flexion')}</Key><Key color="#FF8A3D" dash="dash">{tr('伸展', 'Extension')}</Key></div>
        </div>
        <div className="cols3">
          {pfj.map(([file, title, dir, point]) => (
            <figure key={file}>
              <figcaption>{title}<small>{dir}</small></figcaption>
              <p className="takeaway">{point}</p>
              <img src={`/research/${file}.svg`} width="312" height="238" loading="lazy" alt={tr(`${title}の荷重と屈曲角度のグラフ`, `${title} load against flexion angle`)} />
            </figure>
          ))}
        </div>
      </figure>

      <div className="rig">
        <div className="rig-photo">
          <img src="/research/simulator.jpg" width="1540" height="1260" loading="lazy" alt={tr('膝関節シミュレータの全体写真．膝の模型，モーター，信号調整器が一つの台に並んでいる', 'The knee simulator: knee model, motor, and signal conditioners on one base')} />
          {marks.map(([left, top], i) => <span key={left} className="mark mono" style={{ left, top }}>{i + 1}</span>)}
          <div className="rig-soft">
            <img src="/research/software.jpg" width="1920" height="1032" loading="lazy" alt={tr('計測ソフトの画面．カメラ映像と，膝蓋骨と脛骨にかかる力の矢印を同時に表示している', 'Measurement software showing camera video next to force arrows for the patella and tibia')} />
            <span className="mark mono">5</span>
          </div>
        </div>
        <div>
          <h3>{tr('装置の全体', 'The whole rig')}</h3>
          <ol className="parts">
            {parts.map(([n, name, text]) => <li key={n}><span className="mono accent">{n}</span><span>{name}<small>{text}</small></span></li>)}
          </ol>
        </div>
      </div>

      <div className="cols2">
        <Idea
          title={tr('工夫 1　薄い膝蓋骨の試し部品にセンサを収める', 'Idea 1: Fitting a sensor into a thin patellar trial')}
          label={tr('改良前と改良後の断面図', 'Cross-sections before and after the change')}
          before={<><b>{tr('改良前', 'Before')}</b><TrialSection /><p>{tr('ねじの頭が骨側へ突き出す', 'The screw head sticks out toward the bone')}<span className="bad">{tr('→ 骨に当たって設置できない', '→ It hits the bone and cannot be seated')}</span></p></>}
          after={<><b className="accent">{tr('改良後', 'After')}</b><TrialSection improved /><p>{tr('低頭ねじを関節側から締める', 'A low-head screw is tightened from the joint side')}<span className="accent">{tr('→ 骨側に金属が出ない', '→ No metal on the bone side')}</span></p></>}
        />
        <Idea
          title={tr('工夫 2　手で止めて測る → モーターで連続に測る', 'Idea 2: From stop-and-measure to continuous motion')}
          label={tr('手で測った場合とモーターで測った場合の模式図', 'Sketch of manual versus motor-driven measurement')}
          before={<><b>{tr('手で 10° ごとに止める', 'By hand, stopping every 10°')}</b><PlotSketch /><p>{tr('動きが毎回違い，止めた角度の値しか分からない', 'Motion varies each time, with values only where it stops')}</p></>}
          after={<><b className="accent">{tr('モーターで 0–90° を連続', 'By motor, continuously over 0–90°')}</b><PlotSketch continuous /><p>{tr('途中の変化まで測れる．機構は自ら発案・設計', 'Captures what happens in between. I devised and designed the mechanism')}</p></>}
        />
      </div>
      <p className="dim">{tr('計測ソフトは仕様を自分で決め，生成AIも活用して C# で開発．', 'I defined the spec of the measurement software and developed it in C#, with help from generative AI.')}</p>

      <div className="findings">
        <div>
          <h3>{tr('わかったこと', 'What I found')}<small>{tr('膝の模型での結果', 'Results on a knee model')}</small></h3>
          <ul>{known.map(([a, b]) => <li key={a}><b>{a}</b><small>{b}</small></li>)}</ul>
        </div>
        <div>
          <div className="gap gap-head"><h3>{tr('まだわからないこと', 'What is still unknown')}</h3><span /><h3 className="accent">{tr('今後の展望', 'Next steps')}</h3></div>
          <ul>{gaps.map(([a, b, c]) => <li key={a} className="gap"><div><b>{a}</b><small>{b}</small></div><Arrow /><span className="next">{c}</span></li>)}</ul>
        </div>
      </div>
      <p className="card goal"><span className="accent">{tr('目指す姿', 'The goal')}</span>{tr('手術中に，靱帯の張り具合を数値で確かめられる道具へ．', 'A tool that lets surgeons check ligament tension in numbers during surgery.')}</p>
    </section>
  );
}

export default Research;
