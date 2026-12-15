import { useLang } from '../i18n/LangContext';

const SOCIAL = [
  ['GitHub', 'https://github.com/sutogo'],
  ['Wantedly', 'https://www.wantedly.com/id/KHO'],
  ['LinkedIn', 'https://linkedin.com/in/kosuke-tokashiki-963a873b0'],
];

function Contact() {
  const { tr } = useLang();

  return (
    <section id="contact" className="wrap">
      <div className="card contact">
        <div>
          <h2>{tr('お気軽にご連絡ください', 'Feel free to reach out')}</h2>
          <p className="dim">
            {tr(
              '28卒・2028年3月修了予定．ハードウェアとソフトウェアの両方に関わる開発を志望しています．',
              'Graduating in March 2028. Looking for development work that spans both hardware and software.',
            )}
          </p>
          <div className="btns">
            {SOCIAL.map(([name, url]) => (
              <a key={name} className="btn small" href={url} target="_blank" rel="noopener noreferrer">
                {name}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#FF9A52" strokeWidth="1.5" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" /></svg>
              </a>
            ))}
          </div>
        </div>
        <form action="https://formspree.io/f/mnnvrzpp" method="POST">
          <label>{tr('お名前', 'Name')}<input type="text" name="name" autoComplete="name" required /></label>
          <label>{tr('メールアドレス', 'Email')}<input type="email" name="email" autoComplete="email" required /></label>
          <label>{tr('メッセージ', 'Message')}<textarea name="message" rows={4} required /></label>
          <button type="submit" className="btn primary">{tr('送信する', 'Send')}</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
