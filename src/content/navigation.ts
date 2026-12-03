import { NavigationConfig } from '../types/content';

export const INITIAL_NAVIGATION: NavigationConfig = {
  headerItems: [
    { id: 'nav-home', label: 'خانه', path: '/', order: 1, visible: true },
    { id: 'nav-games', label: 'بازی‌ها', path: '/games', order: 2, visible: true },
    { id: 'nav-about', label: 'درباره ما', path: '/about', order: 3, visible: true },
    { id: 'nav-contact', label: 'تماس با ما', path: '/contact', order: 4, visible: true },
  ],
  ctaLabel: 'مشاهده بازی‌ها',
  ctaPath: '/games',
  footer: {
    tagline:
      'استودیو مستقل توسعه بازی‌های موبایل برای خلق تجربه‌های جذاب و باکیفیت در پلتفرم اندروید.',
    copyrightText: 'استودیو کندی گیم. تمامی حقوق محفوظ است.',
    columns: [
      {
        id: 'col-studio',
        title: 'استودیو',
        links: [
          { id: 'f-home', label: 'خانه', path: '/', order: 1, visible: true },
          { id: 'f-games', label: 'بازی‌ها', path: '/games', order: 2, visible: true },
          { id: 'f-about', label: 'درباره ما', path: '/about', order: 3, visible: true },
          { id: 'f-contact', label: 'تماس با ما', path: '/contact', order: 4, visible: true },
        ],
      },
      {
        id: 'col-games',
        title: 'بازی‌ها',
        links: [
          {
            id: 'f-brain',
            label: 'چالش هوش',
            path: '/games/brain-challenge',
            order: 1,
            visible: true,
          },
          {
            id: 'f-color',
            label: 'دنیای رنگ‌ها',
            path: '/games/color-world',
            order: 2,
            visible: true,
          },
        ],
      },
    ],
  },
};
