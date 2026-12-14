export type Lang = "bn" | "en";
export type ThemeMode = "light" | "dark";
export type ColorSeed =
  | "indigo"
  | "blush"
  | "amber"
  | "matcha"
  | "cyber"
  | "goldnight"
  | "coral";
export type ProjectCategory = "all" | "android" | "web";
export type SpringPresetKey = "fast" | "default" | "slow";

export interface LocalizedProjectCopy {
  summary: string;
  details: string;
  features: string[];
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  tone: "tone-primary" | "tone-secondary" | "tone-tertiary";
  tag: string;
  title: string;
  url: string;
  icon: "music" | "bell" | "upload" | "file" | "phone" | "sparkles";
  stack: string[];
  bn: LocalizedProjectCopy;
  en: LocalizedProjectCopy;
}

export interface LocalizedSiteCopy {
  brandName: string;
  navHome: string;
  navAbout: string;
  navProjects: string;
  navLab: string;
  navContact: string;
  magicBtn: string;
  statusText: string;
  greeting: string;
  fullName: string;
  heroBio: string;
  ctaProjects: string;
  ctaContact: string;
  bannerCaption: string;
  hl1Title: string;
  hl1Desc: string;
  hl2Title: string;
  hl2Desc: string;
  hl3Title: string;
  hl3Desc: string;
  aboutEyebrow: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  studioCaption: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  skillsEyebrow: string;
  skillsTitle: string;
  skillsSub: string;
  sg1Title: string;
  sg2Title: string;
  sg3Title: string;
  sg4Title: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsSub: string;
  searchPlaceholder: string;
  filterAll: string;
  filterAndroid: string;
  filterWeb: string;
  noResults: string;
  viewDetails: string;
  servicesEyebrow: string;
  servicesTitle: string;
  srv1Title: string;
  srv1Desc: string;
  srv2Title: string;
  srv2Desc: string;
  srv3Title: string;
  srv3Desc: string;
  journeyEyebrow: string;
  journeyTitle: string;
  j1Badge: string;
  j1Title: string;
  j1Desc: string;
  j2Badge: string;
  j2Title: string;
  j2Desc: string;
  j3Badge: string;
  j3Title: string;
  j3Desc: string;
  labEyebrow: string;
  labTitle: string;
  labDesc: string;
  labRadiusLabel: string;
  labSpringLabel: string;
  labBounceBtn: string;
  labBoxText: string;
  contactEyebrow: string;
  contactTitle: string;
  contactDesc: string;
  copyEmail: string;
  directEmail: string;
  formName: string;
  formEmail: string;
  formMessage: string;
  formSend: string;
  modalClose: string;
  modalGithub: string;
  footerText: string;
  copiedEmail: string;
  formSuccess: string;
  formError: string;
}
