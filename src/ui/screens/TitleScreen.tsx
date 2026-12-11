import { useTranslation } from 'react-i18next'
import { version } from '../../../package.json'
import { useAppStore } from '../../store/appStore'
import { Button } from '../Button'
import { ExternalLinks } from '../ExternalLinks'
import { SettingsIcon } from '../icons'
import { TitleDemo } from './TitleDemo'

export function TitleScreen() {
  const { t } = useTranslation()
  const go = useAppStore((s) => s.go)
  const openSettings = useAppStore((s) => s.openSettings)
  const openHelp = useAppStore((s) => s.openHelp)
  return (
    <main className="relative isolate mx-auto flex min-h-full max-w-sm flex-col items-center justify-center gap-4 p-6">
      {/* 背景: CPU 同士のデモ対戦。文字とボタンが読めるよう暗くする */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 flex items-center justify-center overflow-hidden p-2 opacity-45"
        aria-hidden="true"
      >
        <TitleDemo />
      </div>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-slate-950/40 via-slate-950/10 to-slate-950/60"
        aria-hidden="true"
      />
      {/* バージョン（画面の右上） */}
      <span className="fixed top-[max(8px,env(safe-area-inset-top))] right-[max(12px,env(safe-area-inset-right))] font-mono text-xs text-slate-500">
        v{version}
      </span>
      <h1 className="text-center text-5xl leading-none font-black tracking-tight">
        <span className="block text-slate-100">CITY</span>
        <span className="block bg-gradient-to-r from-red-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">
          CHASE
        </span>
      </h1>
      <p className="mb-8 text-center text-sm font-medium text-slate-400">{t('title.tagline')}</p>
      <Button size="lg" className="w-full" onClick={() => go('select')}>
        {t('title.start')}
      </Button>
      <Button size="lg" variant="subtle" className="w-full" onClick={openHelp}>
        {t('title.help')}
      </Button>
      <Button
        size="lg"
        variant="subtle"
        className="flex w-full items-center justify-center gap-2"
        onClick={openSettings}
      >
        <SettingsIcon />
        {t('title.settings')}
      </Button>
      <div className="mt-4">
        <ExternalLinks from="title" />
      </div>
    </main>
  )
}
