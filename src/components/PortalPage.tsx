import { Badge, Heading, Image, Link, Main, Paragraph, Section, Text, View } from '@hozo/core';
import { projects } from '../data/projects';
import { GitHubIcon } from './Icons';
import { ProjectCard } from './ProjectCard';

export interface PortalPageProps {
  lang: 'en' | 'ja';
}

const copy = {
  en: {
    intro:
      'Personal portal and directory for open-source tools, UI compilers, and developer utilities.',
    githubProfile: 'GitHub Profile',
    featuredTitle: 'Featured Projects',
    featuredSubtitle: 'Highlighted applications and open-source projects',
    otherTitle: 'Other Projects & Tools',
    otherSubtitle: 'Applications, CLI tools, and repositories',
    heroLabel: 'Profile',
  },
  ja: {
    intro:
      '個人開発のツールやオープンソースソフトウェアのポータルページです。Windows ユーティリティ、UI コンパイラ、CLI ツールなどを開発しています。',
    githubProfile: 'GitHub プロフィール',
    featuredTitle: 'Featured Projects',
    featuredSubtitle: '主要なアプリケーションとオープンソースプロジェクト',
    otherTitle: 'Other Projects & Tools',
    otherSubtitle: 'アプリケーション・CLI ツール・リポジトリ',
    heroLabel: 'プロフィール',
  },
} as const;

export function PortalPage({ lang }: PortalPageProps) {
  const t = copy[lang];
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <Main className="flex-1">
      <View className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        {/* Hero Section */}
        <Section accessibilityLabel={t.heroLabel} className="mb-16 sm:mb-24">
          <View className="flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <View className="relative">
              <Image
                src="https://avatars.githubusercontent.com/u/5704673?v=4"
                alt="iray-tno"
                width={112}
                height={112}
                loading="eager"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 shadow-sm object-cover"
              />
              <Text
                aria-hidden={true}
                className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full text-xs font-mono bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow"
              >
                💊
              </Text>
            </View>

            <View className="gap-3">
              <View className="flex-row items-center gap-3">
                <Heading
                  level={1}
                  className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white"
                >
                  iray-tno
                </Heading>
                <Badge className="text-xs px-2 py-0.5 rounded-full font-mono bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  tanao
                </Badge>
              </View>

              <Paragraph className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium">
                Side quests may have side effects.
              </Paragraph>

              <Paragraph className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
                {t.intro}
              </Paragraph>

              <View className="flex-row items-center gap-3 pt-2">
                <Link
                  href="https://github.com/iray-tno"
                  external
                  className="inline-flex flex-row items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:opacity-90 transition-opacity"
                >
                  <Text>{t.githubProfile}</Text>
                  <GitHubIcon className="w-3.5 h-3.5 fill-current" />
                </Link>
                <Link
                  href="https://x.com/iray_tno"
                  external
                  className="inline-flex flex-row items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <Text>X (@iray_tno)</Text>
                </Link>
              </View>
            </View>
          </View>
        </Section>

        {/* Featured Projects */}
        <Section accessibilityLabel={t.featuredTitle} className="mb-16">
          <View className="mb-6">
            <Heading
              level={2}
              className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              {t.featuredTitle}
            </Heading>
            <Paragraph className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {t.featuredSubtitle}
            </Paragraph>
          </View>

          <View className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} lang={lang} />
            ))}
          </View>
        </Section>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <Section accessibilityLabel={t.otherTitle} className="mb-16">
            <View className="mb-6">
              <Heading
                level={2}
                className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
              >
                {t.otherTitle}
              </Heading>
              <Paragraph className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {t.otherSubtitle}
              </Paragraph>
            </View>

            <View className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherProjects.map((project) => (
                <ProjectCard key={project.title} project={project} lang={lang} />
              ))}
            </View>
          </Section>
        )}
      </View>
    </Main>
  );
}
