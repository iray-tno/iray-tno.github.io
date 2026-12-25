import { Header, Link, Nav, Text, View } from '@hozo/core';
import { GitHubIcon } from './Icons';

export interface SiteHeaderProps {
  lang: 'en' | 'ja';
}

export function SiteHeader({ lang }: SiteHeaderProps) {
  return (
    <Header className="border-b border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-md sticky top-0 z-50 bg-white/70 dark:bg-zinc-950/70">
      <View className="w-full max-w-5xl mx-auto px-4 sm:px-6 h-16 flex-row items-center justify-between">
        <Link
          href={lang === 'en' ? '/' : '/ja/'}
          className="inline-flex flex-row items-center gap-2.5 font-bold text-lg tracking-tight group"
        >
          <View className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-100 items-center justify-center transition-transform group-hover:scale-105">
            <Text className="text-white dark:text-zinc-900 font-mono text-sm">i</Text>
          </View>
          <Text className="text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            iray-tno
          </Text>
        </Link>

        <View className="flex-row items-center gap-4 sm:gap-6 text-sm font-medium">
          <Nav
            accessibilityLabel={lang === 'en' ? 'Language' : '言語切替'}
            className="flex-row items-center rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5 bg-zinc-100/70 dark:bg-zinc-900/70 text-xs"
          >
            {lang === 'en' ? (
              <Link
                href="/"
                accessibilityLabel="English"
                className="px-2 py-1 rounded-md transition-all bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-xs"
              >
                EN
              </Link>
            ) : (
              <Link
                href="/"
                accessibilityLabel="English"
                className="px-2 py-1 rounded-md transition-all text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              >
                EN
              </Link>
            )}
            {lang === 'ja' ? (
              <Link
                href="/ja/"
                accessibilityLabel="日本語"
                className="px-2 py-1 rounded-md transition-all bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-xs"
              >
                JA
              </Link>
            ) : (
              <Link
                href="/ja/"
                accessibilityLabel="日本語"
                className="px-2 py-1 rounded-md transition-all text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              >
                JA
              </Link>
            )}
          </Nav>

          <Nav
            accessibilityLabel={lang === 'en' ? 'Social links' : '外部リンク'}
            className="flex-row items-center gap-3 sm:gap-4"
          >
            <Link
              href="https://github.com/iray-tno"
              external
              accessibilityLabel="GitHub"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors inline-flex flex-row items-center gap-1.5"
            >
              <GitHubIcon />
              <Text className="hidden sm:inline">GitHub</Text>
            </Link>
            <Link
              href="https://x.com/iray_tno"
              external
              accessibilityLabel="X (@iray_tno)"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              X
            </Link>
          </Nav>
        </View>
      </View>
    </Header>
  );
}
