import { Article, Badge, Heading, Link, Paragraph, Text, View } from '@hozo/core';
import type { Project } from '../data/projects';
import { ChevronRightIcon, ExternalLinkIcon } from './Icons';

export interface ProjectCardProps {
  project: Project;
  lang: 'en' | 'ja';
}

export function ProjectCard({ project, lang }: ProjectCardProps) {
  const content = (
    <>
      <View>
        <View className="flex-row items-start justify-between gap-3 mb-3">
          <Heading
            level={3}
            className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
          >
            {project.title}
          </Heading>
          {project.badge && (
            <Badge className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 shrink-0">
              {project.badge[lang]}
            </Badge>
          )}
        </View>

        <Paragraph className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
          {project.description[lang]}
        </Paragraph>
      </View>

      <View>
        <View className="flex-row flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <Text
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 font-mono"
            >
              {tag}
            </Text>
          ))}
        </View>

        <View className="flex-row items-center gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/60 text-sm">
          {project.siteUrl && (
            <Link
              href={project.siteUrl}
              external
              className="inline-flex flex-row items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <Text>{lang === 'en' ? 'Website' : 'サイト'}</Text>
              <ExternalLinkIcon />
            </Link>
          )}

          <Link
            href={project.githubUrl}
            external
            className="inline-flex flex-row items-center gap-1.5 font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <Text>GitHub</Text>
            <ChevronRightIcon />
          </Link>
        </View>
      </View>
    </>
  );

  if (project.featured) {
    return (
      <Article className="relative group rounded-2xl p-6 transition-all duration-300 flex-col justify-between border bg-white/90 dark:bg-zinc-900/80 backdrop-blur-sm border-zinc-300/80 dark:border-zinc-700/80 shadow-md hover:shadow-xl hover:border-indigo-500/50 dark:hover:border-indigo-400/50">
        {content}
      </Article>
    );
  }

  return (
    <Article className="relative group rounded-2xl p-6 transition-all duration-300 flex-col justify-between border bg-white/90 dark:bg-zinc-900/80 backdrop-blur-sm border-zinc-200/70 dark:border-zinc-800/70 hover:shadow-lg hover:border-zinc-400 dark:hover:border-zinc-600">
      {content}
    </Article>
  );
}
