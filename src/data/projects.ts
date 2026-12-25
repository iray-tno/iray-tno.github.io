export type ProjectSchemaType = 'SoftwareApplication' | 'SoftwareSourceCode';

export interface Project {
  title: string;
  description: {
    en: string;
    ja: string;
  };
  tags: string[];
  githubUrl: string;
  siteUrl?: string;
  badge?: {
    en: string;
    ja: string;
  };
  featured?: boolean;
  schemaType: ProjectSchemaType;
  operatingSystem?: string;
}

export const projects: Project[] = [
  {
    title: 'Envarly',
    description: {
      en: 'Windows environment variable manager built with Tauri v2, React, TypeScript, and Rust. Preview every change as a diff before it touches the registry, with safe PATH editing, secret detection, and encrypted snapshots.',
      ja: 'Tauri v2、React、TypeScript、Rust で構築された Windows 環境変数マネージャー。レジストリへ反映する前に差分プレビューでき、安全な PATH 編集・シークレット検出・暗号化スナップショットに対応しています。',
    },
    tags: ['Tauri v2', 'React', 'TypeScript', 'Rust', 'Windows'],
    githubUrl: 'https://github.com/iray-tno/envarly',
    siteUrl: 'https://iray-tno.github.io/envarly/',
    badge: {
      en: 'GUI Tool',
      ja: 'GUI ツール',
    },
    featured: true,
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Windows 10, Windows 11',
  },
  {
    title: 'Hozo',
    description: {
      en: 'A Rust-powered universal UI framework and compiler for React Native. Write components with React Native primitives and Tailwind classes, and compile them into semantic HTML, CSS, and ARIA on the Web or native StyleSheet UI on iOS and Android.',
      ja: 'Rust 製コンパイラで駆動する React Native 向けユニバーサル UI フレームワーク。React Native プリミティブと Tailwind クラスで書いたコンポーネントを、Web ではセマンティックな HTML/CSS/ARIA、モバイルではネイティブ UI へビルド時コンパイルします。',
    },
    tags: ['Rust', 'Compiler', 'React Native', 'TypeScript', 'Web'],
    githubUrl: 'https://github.com/iray-tno/hozo',
    siteUrl: 'https://iray-tno.github.io/hozo/',
    badge: {
      en: 'UI Compiler',
      ja: 'UI コンパイラ',
    },
    featured: true,
    schemaType: 'SoftwareSourceCode',
  },
  {
    title: 'Ankiniki',
    description: {
      en: 'Anki note authoring, management, and study tool spanning CLI, VS Code, and a Tauri desktop app, with Markdown lesson authoring and AnkiConnect sync.',
      ja: 'CLI・VS Code・Tauri デスクトップアプリから Anki ノートの作成・管理・学習を行えるツール。Markdown でのレッスン作成や AnkiConnect 連携に対応しています。',
    },
    tags: ['TypeScript', 'Tauri', 'CLI', 'Anki'],
    githubUrl: 'https://github.com/iray-tno/ankiniki',
    badge: {
      en: 'App & CLI',
      ja: 'アプリ & CLI',
    },
    featured: false,
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Cross-platform',
  },
  {
    title: 'PrepKit',
    description: {
      en: 'Python CLI toolkit for competitive programming and machine learning workflows — C++/Rust preprocessing and minifying, test running, experiment tracking, and automation for AtCoder, CodinGame, and Kaggle.',
      ja: '競技プログラミングと機械学習ワークフローを効率化する Python 製 CLI ツールキット。C++/Rust プリプロセッサ・ミニファイア、テスト実行、実験管理、AtCoder / CodinGame / Kaggle 向け自動化機能を備えています。',
    },
    tags: ['Python', 'CLI', 'Competitive Programming', 'ML'],
    githubUrl: 'https://github.com/iray-tno/prepkit',
    badge: {
      en: 'CLI Tool',
      ja: 'CLI ツール',
    },
    featured: false,
    schemaType: 'SoftwareSourceCode',
  },
  {
    title: 'chirashi-js',
    description: {
      en: 'Personal blog monorepo built with Next.js, Gatsby, and a shared React component library (@chirashi/components).',
      ja: 'Next.js・Gatsby と共有 React コンポーネントライブラリ（@chirashi/components）で構成された個人ブログ用モノレポ。',
    },
    tags: ['TypeScript', 'Next.js', 'React', 'Monorepo'],
    githubUrl: 'https://github.com/iray-tno/chirashi-js',
    badge: {
      en: 'Blog / Monorepo',
      ja: 'ブログ / モノレポ',
    },
    featured: false,
    schemaType: 'SoftwareSourceCode',
  },
];
