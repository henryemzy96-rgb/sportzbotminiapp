const CHANNEL_URL = 'https://t.me/venusbigone_Cambodia_official';

const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

if (typeof tg.openTelegramLink === 'function') {
  tg.openTelegramLink(CHANNEL_URL);
  tg.close();
} else {
  window.location.href = CHANNEL_URL;
}
