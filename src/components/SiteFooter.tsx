import { Footer, Link, Nav, Text, View } from '@hozo/core';

export interface SiteFooterProps {
  lang: 'en' | 'ja';
}

export function SiteFooter({ lang }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <Footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-8 text-xs text-zinc-500 dark:text-zinc-400">
      <View className="w-full max-w-5xl mx-auto px-4 sm:px-6 flex-col sm:flex-row items-center justify-between gap-4">
        <Text className="text-zinc-500 dark:text-zinc-400">
          © {year} iray-tno. Built with Astro &amp; Hozo.
        </Text>
        <Nav
          accessibilityLabel={lang === 'en' ? 'Footer links' : 'フッターリンク'}
          className="flex-row items-center gap-4"
        >
          <Link
            href="https://github.com/iray-tno"
            external
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:underline transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://x.com/iray_tno"
            external
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:underline transition-colors"
          >
            X (@iray_tno)
          </Link>
          <Link
            href="/llms.txt"
            className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:underline transition-colors"
          >
            llms.txt
          </Link>
        </Nav>
      </View>
    </Footer>
  );
}
