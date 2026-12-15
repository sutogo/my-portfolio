export type Text = { ja: string; en: string };

export type Work = {
  id: string;
  tech: string;
  title: Text;
  desc: Text;
  short?: Text; // あるものだけ一覧に大きく出す
  story?: { challenge: Text; action: Text; result: Text };
  github?: string;
  image?: string;
};

export const works: Work[] = [
  {
    id: 'formula',
    tech: 'EV / Founder',
    title: { ja: '学生フォーミュラEVチームの創設', en: 'Founding a Student Formula EV Project' },
    desc: { ja: '短期大学部1年次に，学生フォーミュラのEVクラスに挑む「FIT EV Formula Car Project」を立ち上げ．4名で始め，現在は5名で活動．', en: 'In my first year of junior college, I founded the FIT EV Formula Car Project to compete in the EV class of Student Formula. It started with four members and now has five.' },
    short: { ja: 'ゼロから立ち上げ，現在 5 名．まずシャシーを製作', en: 'Started from zero, now five members. Chassis built first' },
    story: {
      challenge: { ja: '立ち上げ時は資金，部品，作業場所，人手，大学の承認と，あらゆるものが不足していました．', en: 'At launch, everything was in short supply: funding, parts, workspace, people, and university approval.' },
      action: { ja: '学生フォーミュラには内燃機関（ICV）クラスもある中で，あえてEVクラスを選びました．自動車科と自動車部品メーカーで培った知識がどこまで通用するかを試したかったこと，電気分野に苦手意識を持つ学生が多い中で，自動車と電気工学を楽しく学べる場をつくりたかったことが理由です．EVという選択がSDGsと新規性の両面で大学の関心を引き，承認につながったと考えています．', en: 'Student Formula also has a combustion (ICV) class, but I deliberately chose EV. I wanted to test how far the knowledge I had built in an automotive high school program and at an automotive parts manufacturer would take me, and to create a place where students who feel uneasy about electrical engineering can enjoy learning it alongside automotive engineering. I believe the EV choice caught the university\'s interest for both sustainability (SDGs) and novelty, which led to its approval.' },
      result: { ja: '限られた資源の中で，まずシャシーを製作しました．大会レギュレーションへの適合は今後の課題です．', en: 'With limited resources, we built the chassis first. Meeting the competition regulations is the next challenge.' },
    },
  },
  {
    id: 'adas',
    tech: 'Unity / MATLAB',
    title: { ja: 'ADAS機能シミュレーション環境（Unity × MATLAB）', en: 'ADAS Function Simulation Environment (Unity × MATLAB)' },
    desc: { ja: '短期大学部2年次の研究．UnityとMATLAB（Simulink）を連携させ，ADAS（先進運転支援システム）の機能をシミュレーション上で確かめられる環境を，共同研究者と2名で構築．', en: 'A second-year junior college research project. With a co-researcher, I built an environment that connects Unity and MATLAB (Simulink) to test advanced driver-assistance system (ADAS) functions in simulation.' },
    short: { ja: 'Unity × MATLAB 連携．学長賞', en: 'Unity × MATLAB integration. President\'s Award' },
    story: {
      challenge: { ja: '当初はハンドルコントローラーとUnityが同期せず，運転操作をシミュレーションに反映できない，使えない状態でした．', en: 'At first, the steering wheel controller would not synchronize with Unity, so driver input could not reach the simulation and the environment was unusable.' },
      action: { ja: 'ハンドルコントローラーとUnityの同期を実現し，実際にハンドルを操作して車両を走らせられる状態にしました．あわせてUnity上の走行コースを作成し，車両を検知すると自動で回避するアルゴリズムを実装しました．車両モデルと障害物検知アルゴリズムは共同研究者が構築しました．', en: 'I got the steering wheel controller and Unity synchronized, so the vehicle could be driven by actually turning the wheel. I also built the driving course in Unity and implemented an algorithm that automatically steers around a vehicle once it is detected. My co-researcher built the vehicle model and the obstacle detection algorithm.' },
      result: { ja: '短期大学部で学長賞を受賞しました．', en: 'Received the President\'s Award at FIT Junior College.' },
    },
  },
  {
    id: 'seminarQa',
    tech: 'Python / FastAPI',
    title: { ja: 'ゼミ質疑支援アプリ', en: 'Seminar Q&A Support App' },
    desc: { ja: '研究室のゼミで，聴衆がスマートフォンから匿名で質問を投稿し，共感の多い順に答えていくWebアプリ．聴衆が理解を見失った時刻を「わからん」として記録し，発表のどこで伝わらなかったかをグラフで発表者に返す．外部と通信せず，LAN内だけで動作．', en: 'A web app for lab seminars: the audience posts questions anonymously from their phones, and questions are answered in order of upvotes. Moments when listeners lose track are logged with an "I\'m lost" button and returned to the presenter as a graph of where the talk stopped landing. Runs entirely on the local network with no external connections.' },
    short: { ja: '匿名の質問と「わからん」の時刻を発表者へ', en: 'Anonymous questions and "I\'m lost" moments, back to the speaker' },
    github: 'https://github.com/sutogo/seminar-qa-',
    image: '/seminar_qa.png',
  },
  {
    id: 'mysteryWalk',
    tech: 'Kotlin / Compose',
    title: { ja: 'Mystery Walk（散歩ナビ）', en: 'Mystery Walk (Walking Navigation App)' },
    desc: { ja: '目的地を伏せたまま，コンパスが指す方向と距離だけを頼りに未知のスポットを探索する，Android向けの散歩ナビ．歩いた距離に応じた経験値とレベル，到着したスポットの履歴表示，通信が途切れても出発地点へ戻れる帰還モードを備える．', en: 'An Android walking navigator that hides the destination and guides you only by compass direction and distance. Includes XP and levels based on distance walked, a history of arrived spots, and a return mode that guides you back to the start even when offline.' },
    short: { ja: '方角と距離だけで歩く散歩ナビ', en: 'A walking navigator with only direction and distance' },
    github: 'https://github.com/sutogo/MysteryWalkApp',
  },
  {
    id: 'timeVisible',
    tech: 'Python / Flask',
    title: { ja: '福工大前駅 デジタル時刻表', en: 'Fukkodai-mae Station Digital Timetable' },
    desc: { ja: 'JR福工大前駅専用のデジタル時刻表．次の列車までの残り時間と，駅までの徒歩時間をもとに「歩いても間に合います」「急げば間に合います」と行動を提案する．遅延・運休情報は15分ごとに自動取得して表示．', en: 'A digital timetable dedicated to JR Fukkodai-mae Station. It shows the time until the next train and, based on walking time to the station, suggests whether you can walk or need to hurry. Delay and suspension info is fetched automatically every 15 minutes.' },
    short: { ja: '「歩いても間に合う」を提案する時刻表', en: 'A timetable that tells you when you can still walk' },
    github: 'https://github.com/sutogo/Time_visible_FIT',
    image: '/time_visible_fit.png',
  },
  {
    id: 'kneeSim',
    tech: 'Python',
    title: { ja: '人工膝関節運動力学シミュレーター', en: 'Knee Joint Kinetics Simulator' },
    desc: { ja: '特定の屈曲角度における膝の安定した3次元的な姿勢（内外反・内外旋）を，ポテンシャルエネルギー最小化で計算するPythonアプリケーション．各角度での関節角度，靭帯（MCL・LCL・膝蓋靭帯）の張力，関節面の接触力を算出し，グラフで可視化します．', en: 'A Python application that computes the stable 3D posture of the knee (varus/valgus, internal/external rotation) at given flexion angles by potential energy minimization. It calculates joint angles, ligament tensions (MCL, LCL, patellar ligament), and articular contact forces, and plots the results.' },
    short: { ja: '膝の姿勢と靱帯の張力を計算', en: 'Computes knee posture and ligament tension' },
    github: 'https://github.com/sutogo/Knee-joint-simulation',
    image: '/simulation_results.png',
  },
  {
    id: 'reservation',
    tech: 'Python / Flet',
    title: { ja: '大学の工作機械予約システム', en: 'University Machine Tool Reservation System' },
    desc: { ja: '工作機械の予約を管理するWebアプリケーション．月間カレンダーでの予約状況の確認，機械ごとの利用状況グラフ，メンテナンス期間の設定，CSV出力に対応．', en: 'A web application for managing machine tool reservations, with a monthly calendar view, per-machine usage charts, maintenance period settings, and CSV export.' },
    github: 'https://github.com/sutogo/Reservation_System',
    image: '/Reservation_System.png',
  },
  {
    id: 'ballistic',
    tech: 'Python',
    title: { ja: '戦車砲弾弾道計算アプリ', en: 'Tank Shell Ballistics Calculator' },
    desc: { ja: '物理法則に基づき，戦車の砲弾が描く弾道をシミュレーションするアプリケーション．', en: 'An application that simulates the trajectory of a tank shell based on physical laws.' },
    github: 'https://github.com/sutogo/Ballistic_Trajectory',
    image: '/Ba_Tr.png',
  },
  {
    id: 'memory',
    tech: 'JavaScript',
    title: { ja: '神経衰弱アプリ', en: 'Memory Card Game' },
    desc: { ja: 'クラシックなカードゲーム「神経衰弱」をブラウザ上で遊べるように実装．', en: 'A browser implementation of the classic card-matching game.' },
    github: 'https://github.com/sutogo/Nervous_breakdown',
    image: '/Nervous_breakdown.png',
  },
];
