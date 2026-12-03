import { ContactInfo, StudioInfo } from '../types/content';
import { STUDIO_ASSETS } from './assets';

export const INITIAL_STUDIO_INFO: StudioInfo = {
  studioName: 'کندی گیم',
  tagline: 'دنیاهای شاد و سرگرم‌کننده، ساخته شده با ظرافت موبایلی.',
  shortBio:
    'کندی گیم یک استودیو مستقل بازی‌سازی موبایل است که تجربه‌های معمایی و سرگرم‌کننده باکیفیت را برای کاربران اندروید در سراسر جهان می‌سازد.',
  fullStory:
    'کندی گیم با اشتیاق به خلق سرگرمی‌های لمسی و لذت‌بخش موبایلی بنیان‌گذاری شد و طراحی خلاقانه بازی را با مهندسی دقیق ترکیب می‌کند. هر عنوان از پایه برای ارگونومی موبایل طراحی شده تا دنیاهای بصری رنگارنگ را با گیم‌پلی روان و واکنش‌گرا در هم آمیزد.',
  mission:
    'ساخت بازی‌های اندرویدی در دسترس و به‌یادماندنی که حس کنجکاوی، آرامش و شادی روزمره را در بازیکنان برانگیزد.',
  vision:
    'ساخت مجموعه‌ای متمرکز از بازی‌های معمایی و کژوال شاخص که با کیفیت ماندگار و طراحی بازیکن‌محور شناخته شوند.',
  location: '',
  foundedYear: '',
  logo: STUDIO_ASSETS.logo.url,
};

export const INITIAL_CONTACT_INFO: ContactInfo = {
  email: 'support@candygame.bond',
  supportEmail: 'support@candygame.bond',
  phone: '',
  address: '',
  businessHours: '',
  socialLinks: [
    {
      id: 'social-instagram',
      platform: 'Instagram',
      label: 'اینستاگرام',
      url: 'https://www.instagram.com/candystudiogame?gwpx=ODJ6cWs0Z2owbDZk',
    },
    {
      id: 'social-youtube',
      platform: 'YouTube',
      label: 'یوتیوب',
      url: 'https://www.youtube.com/channel/UCIkhGA6X_ynyBiJ4RP2W2GA',
    },
  ],
  googlePlayDeveloperUrl: '',
};
