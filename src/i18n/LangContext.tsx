import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Lang = 'ja' | 'en';

const LangContext = createContext({ lang: 'ja' as Lang, toggleLang: () => {} });

// tr('日本語', 'English') — 文言は使う場所に日英を並べて書く
// eslint-disable-next-line react-refresh/only-export-components -- 開発時の部分更新にしか関わらない
export function useLang() {
  const { lang, toggleLang } = useContext(LangContext);
  const tr = <T,>(ja: T, en: T): T => (lang === 'ja' ? ja : en);
  return { lang, toggleLang, tr };
}

export function LangProvider({ children }: { children: ReactNode }) {
  // 英文の確認が終わるまで日本語だけで公開する．以前に英語を選んだ人にも日本語を出す
  const [lang, setLang] = useState<Lang>('ja');

  // スクリーンリーダーの読み上げ言語が切替に追従するようにする
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, toggleLang: () => setLang(lang === 'ja' ? 'en' : 'ja') }}>
      {children}
    </LangContext.Provider>
  );
}
