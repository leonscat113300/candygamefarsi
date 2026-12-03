export interface AssetEntry {
  id: string;
  label: string;
  expectedFilename: string;
  url: string;
  kind: 'logo' | 'game-icon' | 'screenshot' | 'og-image' | 'illustration';
  fallbackKey: 'candygame-logo' | 'brain-challenge' | 'color-world' | 'generic-game';
}

/**
 * رجیستری مرکزی فایل‌ها و تصاویر استودیو کندی گیم
 */
export const STUDIO_ASSETS: Record<string, AssetEntry> = {
  logo: {
    id: 'studio-logo',
    label: 'لوگوی استودیو کندی گیم',
    expectedFilename: 'Candy_Team_Game_Studio_Logo_c7b30204.webp',
    url: './assets/aistudio/Candy_Team_Game_Studio_Logo_c7b30204.webp',
    kind: 'logo',
    fallbackKey: 'candygame-logo',
  },
  brainChallengeIcon: {
    id: 'brain-challenge-icon',
    label: 'آیکون بازی چالش هوش',
    expectedFilename: 'Kawaii_Brain_Puzzle_Icon-Photoroom_d3e2b289.png',
    url: './assets/aistudio/Kawaii_Brain_Puzzle_Icon-Photoroom_d3e2b289.png',
    kind: 'game-icon',
    fallbackKey: 'brain-challenge',
  },
  colorWorldIcon: {
    id: 'color-world-icon',
    label: 'آیکون بازی دنیای رنگ‌ها',
    expectedFilename: 'gyf-Photoroom_3378e090.png',
    url: './assets/aistudio/gyf-Photoroom_3378e090.png',
    kind: 'game-icon',
    fallbackKey: 'color-world',
  },
  pillarErgonomics: {
    id: 'pillar-ergonomics',
    label: 'تصویر خوش‌دست بودن روی موبایل',
    expectedFilename: 'pillar_ergonomics_1795677108435.jpg',
    url: './src/assets/images/pillar_ergonomics_1795677108435.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  pillarVisualIdentity: {
    id: 'pillar-visual-identity',
    label: 'تصویر رنگ و لعاب شاد بازی‌ها',
    expectedFilename: 'pillar_visual_identity_1795677109221.jpg',
    url: './src/assets/images/pillar_visual_identity_1795677109221.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  pillarReplayability: {
    id: 'pillar-replayability',
    label: 'تصویر بازی‌هایی که تکراری نمی‌شن',
    expectedFilename: 'pillar_replayability_1795677109473.jpg',
    url: './src/assets/images/pillar_replayability_1795677109473.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutStudioStory: {
    id: 'about-studio-story',
    label: 'تصویر داستان استودیومون',
    expectedFilename: 'about_studio_story_1795677109027.jpg',
    url: './src/assets/images/about_studio_story_1795677109027.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutMissionVision: {
    id: 'about-mission-vision',
    label: 'تصویر ماموریتمون',
    expectedFilename: 'about_mission_vision_1795677109801.jpg',
    url: './src/assets/images/about_mission_vision_1795677109801.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutVision: {
    id: 'about-vision',
    label: 'تصویر نگاهمون به آینده',
    expectedFilename: 'about_vision_1795678955304.jpg',
    url: './src/assets/images/about_vision_1795678955304.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutValueClarity: {
    id: 'about-value-clarity',
    label: 'تصویر سادگی و راحتی بازیکن',
    expectedFilename: 'about_value_clarity_1795677110888.jpg',
    url: './src/assets/images/about_value_clarity_1795677110888.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutValueCraft: {
    id: 'about-value-craft',
    label: 'تصویر ظرافت و جزئیات',
    expectedFilename: 'about_value_craft_1795677111493.jpg',
    url: './src/assets/images/about_value_craft_1795677111493.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutValueEngineering: {
    id: 'about-value-engineering',
    label: 'تصویر اجرای سبک و بی‌نقص',
    expectedFilename: 'about_value_engineering_1795677112020.jpg',
    url: './src/assets/images/about_value_engineering_1795677112020.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  homeHeroStudio: {
    id: 'home-hero-studio',
    label: 'فضای کاری استودیو موبایل کندی گیم',
    expectedFilename: 'hero_mobile_studio_1795718243643.jpg',
    url: './src/assets/images/hero_mobile_studio_1795718243643.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
};
