import { useTranslation } from 'react-i18next'
import { trackLinkClick } from '../analytics'

/** 外部リンク（作者のアプリ集と X）。別タブで開く */
const LINKS = {
  lab: 'https://app-lab-rust.vercel.app/?utm_source=city-chase&utm_medium=game',
  follow: 'https://x.com/shooojp19',
} as const

type LinkTarget = keyof typeof LINKS

/** タイトル画面と結果画面の下に置く、控えめな文字リンク */
export function ExternalLinks({ from }: { from: 'title' | 'result' }) {
  const { t } = useTranslation()
  return (
    <nav className="flex flex-col items-center gap-1 text-xs text-slate-400">
      {(Object.keys(LINKS) as LinkTarget[]).map((target) => (
        <a
          key={target}
          href={LINKS[target]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-slate-200"
          onClick={() => trackLinkClick(target, from)}
        >
          {t(`links.${target}`)}
        </a>
      ))}
    </nav>
  )
}
