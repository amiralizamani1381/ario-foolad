import type { Pages, Settings } from '@/lib/types';
import { ABOUT_TEXT } from './about';

export const DEFAULT_PAGES: Pages = {
  about: ABOUT_TEXT,
  domestic: 'تأمین محصولات فولادی و ارسال سریع و مطمئن به سراسر کشور.',
  foreign: 'تأمین و صادرات محصولات فولادی به بازارهای خارج از کشور.',
};

export const DEFAULT_SETTINGS: Settings = {
  telegram: '', whatsapp: '', bale: '', english: '',
  phone1: '021-77913030', phone2: '021-77918090',
  email: 'ariofoolad.co@gmail.com',
  address: 'تهران - نارمک - ۴۶ متری غربی - خیابان بختیاری - نبش رحیمی - پلاک ۱۵۸',
};
