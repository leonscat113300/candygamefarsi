import { PageContent, PageSlug } from '../types/content';
import { STUDIO_ASSETS } from './assets';
import { INITIAL_SEO_CONFIG } from './seo';

export const INITIAL_PAGES: Record<PageSlug, PageContent> = {
  home: {
    slug: 'home',
    title: 'خانه',
    subtitle: 'استودیو کندی گیم',
    hero: {
      id: 'home-hero',
      heading: 'دنیاهای شاد موبایلی، ساخته شده با دقت و ظرافت',
      subheading: 'استودیو بازی‌سازی موبایل',
      body: 'استودیو کندی گیم بازی‌های خلاقانه و باکیفیت اندرویدی می‌سازد که مکانیک‌های لمسی روان را با دنیاهای بصری رنگارنگ ترکیب می‌کنند. آثار شاخص ما را کاوش کنید.',
      image: STUDIO_ASSETS.homeHeroStudio.url,
      primaryCtaLabel: 'مشاهده بازی‌ها',
      primaryCtaPath: '/games',
      secondaryCtaLabel: 'درباره استودیو',
      secondaryCtaPath: '/about',
    },
    sections: {
      featuredGames: {
        id: 'home-featured-games',
        heading: 'عناوین برگزیده اندروید',
        subheading: 'انتشارهای فعلی استودیو',
        body: 'تمامی آثار ما با تمرکز ویژه بر تجربه بازیکنان موبایل ساخته شده‌اند؛ با تأکید بر وضوح، ظرافت اجرایی و سرگرمی روزمره.',
        primaryCtaLabel: 'مشاهده همه بازی‌ها',
        primaryCtaPath: '/games',
      },
      craftPillars: {
        id: 'home-craft-pillars',
        heading: 'چگونه بازی می‌سازیم',
        subheading: 'فلسفه استودیو',
        body: 'هر محصول کندی گیم حاصل یک چرخه منظم طراحی و مهندسی است که برای ایجاد لذت فوری در بازیکن شکل می‌گیرد.',
        items: [
          {
            id: 'pillar-1',
            title: '۰۱. ارگونومی لمسی موبایل',
            description:
              'هر ضربه، کشیدن انگشت و جابه‌جایی صفحه برای بازی تک‌دستی و دو‌دستی در گوشی‌ها و تبلت‌های اندرویدی به‌دقت تنظیم شده است.',
            image: STUDIO_ASSETS.pillarErgonomics.url,
          },
          {
            id: 'pillar-2',
            title: '۰۲. هویت بصری گویا و شاداب',
            description:
              'پالت‌های رنگی زنده، چیدمان فضایی تمیز و رابط کاربری بدون شلوغی، بازیکنان را در دنیای بازی غرق می‌کند.',
            image: STUDIO_ASSETS.pillarVisualIdentity.url,
          },
          {
            id: 'pillar-3',
            title: '۰۳. ارزش تکرار هدفمند',
            description:
              'از معماهای فکری چالش‌برانگیز تا رنگ‌آمیزی‌های آرامش‌بخش، مکانیک‌های ما هم برای استراحت‌های کوتاه و هم بازی‌های طولانی جذاب‌اند.',
            image: STUDIO_ASSETS.pillarReplayability.url,
          },
        ],
      },
      studioCta: {
        id: 'home-studio-cta',
        heading: 'پرسشی دارید یا به همکاری فکر می‌کنید؟',
        subheading: 'ارتباط با کندی گیم',
        body: 'برای پشتیبانی بازیکنان، پیشنهادهای نشر بازی یا دریافت تازه‌های استودیو با تیم ما در تماس باشید.',
        primaryCtaLabel: 'تماس با استودیو',
        primaryCtaPath: '/contact',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.home,
  },
  games: {
    slug: 'games',
    title: 'بازی‌ها',
    subtitle: 'کاتالوگ موبایل ما',
    hero: {
      id: 'games-hero',
      heading: 'فهرست بازی‌های اندروید ما',
      subheading: 'منتشرشده در گوگل‌پلی',
      body: 'تمام عناوین ساخته‌شده توسط استودیو کندی گیم را ببینید. با جستجو می‌توانید جزئیات گیم‌پلی، پلتفرم و دسترسی در فروشگاه را بررسی کنید.',
    },
    sections: {
      catalogIntro: {
        id: 'games-catalog-intro',
        heading: 'طراحی‌شده برای اندروید',
        body: 'هر عنوان را انتخاب کنید تا توضیحات کامل بازی، ویژگی‌های کلیدی و پیوند گوگل‌پلی آن را مشاهده کنید.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.games,
  },
  'brain-challenge': {
    slug: 'brain-challenge',
    title: 'چالش هوش',
    subtitle: 'اندروید · گوگل پلی',
    hero: {
      id: 'brain-challenge-hero',
      heading: 'چالش هوش',
      subheading: 'اندروید · گوگل پلی',
      body: 'ذهن خود را با معماهای خلاقانه، تست‌های هوش غافلگیرکننده و چالش‌های غیرمنتظره محک بزنید! منطق خود را بسنجید، خلاقیتتان را تقویت کنید، خارج از چارچوب بیندیشید و راه‌حل‌های شگفت‌انگیز را در یک بازی معمایی جذاب کشف کنید؛ همیشه و حتی به‌صورت آفلاین!',
      primaryCtaLabel: 'دریافت از گوگل پلی',
      primaryCtaPath: '',
      secondaryCtaLabel: 'همه بازی‌ها',
      secondaryCtaPath: '/games',
    },
    sections: {
      overview: {
        id: 'brain-challenge-overview',
        heading: 'درباره بازی',
        body: 'به بازی چالش هوش خوش آمدید؛ یک بازی معمایی جذاب و سرگرم‌کننده برای آزمایش خلاقیت، به چالش کشیدن طرز فکر و سرگرم کردن شما با معماهای هوشمندانه و پاسخ‌های غیرمنتظره!',
      },
      highlights: {
        id: 'brain-challenge-highlights',
        heading: 'ویژگی‌های کلیدی',
        body: 'ببینید چه چیزهایی چالش هوش را به یک تجربه فکری جذاب و هیجان‌انگیز تبدیل می‌کند!',
      },
      gallery: {
        id: 'brain-challenge-gallery',
        heading: 'تصاویر و اسکرین‌شات‌ها',
        body: 'تصاویر رسمی گیم‌پلی که از طریق مخزن استودیو مدیریت می‌شوند.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages['brain-challenge'],
  },
  'color-world': {
    slug: 'color-world',
    title: 'دنیای رنگ‌ها',
    subtitle: 'اندروید · گوگل پلی',
    hero: {
      id: 'color-world-hero',
      heading: 'دنیای رنگ‌ها',
      subheading: 'اندروید · گوگل پلی',
      body: 'دنیایی رنگارنگ از خلاقیت را کشف کنید! تصاویر دوست‌داشتنی را رنگ‌آمیزی کنید، شخصیت‌های بامزه را نقاشی کنید، رنگ‌های محبوبتان را برگزینید و از یک ماجراجویی آرامش‌بخش ویژه کودکان لذت ببرید.',
      primaryCtaLabel: 'دریافت از گوگل پلی',
      primaryCtaPath: '',
      secondaryCtaLabel: 'همه بازی‌ها',
      secondaryCtaPath: '/games',
    },
    sections: {
      overview: {
        id: 'color-world-overview',
        heading: 'درباره بازی',
        body: 'به دنیای رنگ‌ها خوش آمدید؛ یک بازی رنگ‌آمیزی شاد و خلاقانه ویژه کودکان با دنیایی از تصاویر رنگارنگ، شخصیت‌های دوست‌داشتنی و فعالیت‌های جذاب نقاشی.',
      },
      highlights: {
        id: 'color-world-highlights',
        heading: 'ویژگی‌های کلیدی',
        body: 'دنیایی سرشار از رنگ، خلاقیت و سرگرمی را با دنیای رنگ‌ها تجربه کنید!',
      },
      gallery: {
        id: 'color-world-gallery',
        heading: 'تصاویر و اسکرین‌شات‌ها',
        body: 'تصاویر رسمی گیم‌پلی که از طریق مخزن استودیو مدیریت می‌شوند.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages['color-world'],
  },
  about: {
    slug: 'about',
    title: 'درباره ما',
    subtitle: 'درون استودیو کندی گیم',
    hero: {
      id: 'about-hero',
      heading: 'خلق دنیاهای دیجیتال شاد و سرگرم‌کننده',
      subheading: 'درباره کندی گیم',
      body: 'ما یک استودیو بازی‌سازی موبایل هستیم که بر ساخت تجربه‌های روان، فضاساز و ماندگار برای کاربران اندروید تمرکز داریم.',
      primaryCtaLabel: 'مشاهده بازی‌های ما',
      primaryCtaPath: '/games',
    },
    sections: {
      story: {
        id: 'about-story',
        heading: 'داستان استودیوی ما',
        body: 'کندی گیم حول یک هدف شفاف شکل گرفت: ارائه بازی‌های موبایلی که برای زمان بازیکن ارزش قائل باشند و از طریق طراحی سنجیده و اجرای بی‌نقص، شادی واقعی بیافرینند.',
        image: STUDIO_ASSETS.aboutStudioStory.url,
      },
      missionVision: {
        id: 'about-mission-vision',
        heading: 'ماموریت ما',
        body: 'هدایت‌شده با هنر بازیکن‌محور و شادی خلاقانه ماندگار.',
        image: STUDIO_ASSETS.aboutMissionVision.url,
      },
      vision: {
        id: 'about-vision',
        heading: 'چشم‌انداز ما',
        body: 'ساخت مجموعه‌ای متمرکز از بازی‌های معمایی و کژوال شاخص که با کیفیت ماندگار و طراحی بازیکن‌محور شناخته شوند.',
        image: STUDIO_ASSETS.aboutVision.url,
      },
      values: {
        id: 'about-values',
        heading: 'ارزش‌های بنیادین استودیو',
        body: 'اصولی که راهنمای ما در هر نمونه اولیه، طراحی هنری و انتشار نسخه جدید است.',
        items: [
          {
            id: 'val-1',
            title: 'شفافیت و تمرکز بر بازیکن',
            description:
              'رابط‌های کاربری تمیز، راهنمایی شهودی و واکنش لمسی سریع از همان اولین لمس صفحه.',
            image: STUDIO_ASSETS.aboutValueClarity.url,
          },
          {
            id: 'val-2',
            title: 'ظرافت خلاقانه در ساخت',
            description:
              'سیستم‌های رنگی هماهنگ، هندسه بازیگوشانه و توجه دقیق به جزئیات تعاملی.',
            image: STUDIO_ASSETS.aboutValueCraft.url,
          },
          {
            id: 'val-3',
            title: 'مهندسی پایدار و قابل‌اعتماد',
            description:
              'اجرای روان و خروجی‌های سبک و بهینه‌شده برای طیف گسترده‌ای از دستگاه‌های اندرویدی.',
            image: STUDIO_ASSETS.aboutValueEngineering.url,
          },
        ],
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.about,
  },
  contact: {
    slug: 'contact',
    title: 'تماس با ما',
    subtitle: 'در ارتباط باشید',
    hero: {
      id: 'contact-hero',
      heading: 'ارتباط با کندی گیم',
      subheading: 'پشتیبانی بازیکنان و امور استودیو',
      body: 'درباره بازی‌های «چالش هوش» یا «دنیای رنگ‌ها» بازخوردی دارید یا می‌خواهید با تیم کندی گیم در ارتباط باشید؟ از فرم زیر پیام بفرستید یا مستقیماً به support@candygame.bond ایمیل بزنید.',
    },
    sections: {
      formIntro: {
        id: 'contact-form-intro',
        heading: 'ارسال پیام',
        body: 'پیام خود را مستقیماً برای کندی گیم (support@candygame.bond) ارسال کنید. پیام‌ها در صندوق ورودی پنل مدیریت نیز ثبت می‌شوند.',
      },
      directDetails: {
        id: 'contact-direct-details',
        heading: 'اطلاعات تماس استودیو',
        body: 'مستقیماً از طریق ایمیل با کندی گیم تماس بگیرید یا ما را در شبکه‌های اجتماعی رسمی دنبال کنید.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.contact,
  },
};
