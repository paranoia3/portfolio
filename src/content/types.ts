export type Shot = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

export type Link = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  meta: string;
  summary: string;
  points: string[];
  stack: string[];
  links?: Link[];
  note?: string;
  shots?: Shot[];
  figure?: Shot;
  phones?: Shot[];
};

export type Content = {
  lang: string;
  meta: { title: string; description: string };
  nav: Link[];
  hero: {
    name: string;
    role: string;
    intro: string;
    links: Link[];
  };
  stats: { value: string; label: string }[];
  sections: {
    projects: string;
    ai: string;
    study: string;
    learn: string;
    contacts: string;
  };
  projects: Project[];
  ai: { intro: string; points: { title: string; text: string }[] };
  study: { place: string; text: string; interests: string[] };
  learn: string[];
  contacts: { text: string; links: Link[] };
  footer: { text: string; source: Link };
  ui: {
    gallery: string;
    openFull: string;
    stack: string;
    prev: string;
    next: string;
    close: string;
    // знак номера записи в журнале: «№ 01» / «No. 01»
    entry: string;
    // ссылка на другую языковую версию в шапке
    switchLang: Link & { lang: string };
  };
};
