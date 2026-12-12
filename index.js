const { createHmac, timingSafeEqual } = require('node:crypto');
const path = require('node:path');
const express = require('express');
const app = express();

const content = require('./content');
const {
  sendText,
  sendImage,
  sendQuickReplies,
  sendCarousel,
  sendMainMenu,
  sendInfoWithBack
} = require('./messenger');

const { META_APP_SECRET, PAGE_ACCESS_TOKEN, PAGE_ID, VERIFY_TOKEN } = process.env;
if (!META_APP_SECRET || !PAGE_ACCESS_TOKEN || !VERIFY_TOKEN || !/^\d+$/.test(PAGE_ID || '')) {
  console.error('Configure META_APP_SECRET, PAGE_ACCESS_TOKEN, PAGE_ID and VERIFY_TOKEN before starting.');
  process.exit(1);
}

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'hotel.html')));

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN && typeof challenge === 'string') {
    console.log('WEBHOOK_VERIFIED');
    return res.status(200).type('text/plain').send(challenge);
  }
  res.sendStatus(403);
});

const parseWebhook = express.json({
  verify(req, res, body) {
    const signature = req.get('X-Hub-Signature-256') || '';
    if (!/^sha256=[a-f0-9]{64}$/i.test(signature)) {
      throw new Error('Invalid webhook signature');
    }
    const expected = createHmac('sha256', META_APP_SECRET).update(body).digest();
    const received = Buffer.from(signature.slice(7), 'hex');
    if (!timingSafeEqual(expected, received)) {
      throw new Error('Invalid webhook signature');
    }
  }
});

app.post('/webhook', parseWebhook, (req, res) => {
  if (!req.is('application/json') || !req.body?.object) {
    return res.sendStatus(400);
  }
  if (req.body.object !== 'page') {
    return res.sendStatus(404);
  }
  if (!Array.isArray(req.body.entry)) {
    return res.sendStatus(400);
  }

  res.status(200).send('EVENT_RECEIVED');
  void handleEntries(req.body.entry).catch(() => console.error('Webhook processing failed'));
});

app.use((error, req, res, next) => {
  res.sendStatus(error.status || 500);
});

async function handleEntries(entries) {
  for (const entry of entries) {
    if (entry?.id !== PAGE_ID || !Array.isArray(entry.messaging)) continue;

    for (const event of entry.messaging) {
      const senderId = event?.sender?.id;
      if (!senderId || senderId === PAGE_ID || event.message?.is_echo) continue;

      const payload = event.postback?.payload ?? event.message?.quick_reply?.payload;
      if (typeof payload === 'string') {
        await handlePayload(senderId, payload);
      } else if (typeof event.message?.text === 'string') {
        await sendMainMenu(senderId);
      }
    }
  }
}

// ===== 3) Цэсний бүх салбарыг энд удирдана =====
async function handlePayload(senderId, payload) {
  switch (payload) {

    // --- Эхлэл (Send Message #19) ---
    case 'GET_STARTED':
      await sendImage(senderId, content.welcome.imageUrl);
      await sendQuickReplies(senderId, content.welcome.text, content.welcome.buttons);
      break;

    case 'MENU_MAIN':
      await sendMainMenu(senderId);
      break;

    // --- Зочид буудал (Send Message #20 → #21) ---
    case 'MENU_HOTEL':
      await sendQuickReplies(senderId, content.hotel.text, [
        { title: content.hotel.buttonText, payload: 'MENU_HOTEL_ROOMS' },
        { title: content.backToMenuText, payload: content.backToMenuPayload }
      ]);
      break;

    case 'MENU_HOTEL_ROOMS':
      await sendCarousel(senderId, content.hotelRooms);
      await sendInfoWithBack(senderId, "Дэлгэрэнгүй зургуудыг үзэх бол эхний картын «Зураг» товчийг дарна уу. 👆");
      break;

    case 'MENU_HOTEL_ROOM_PHOTOS':
      for (const imageUrl of content.hotelRoomPhotos) {
        await sendImage(senderId, imageUrl);
      }
      await sendInfoWithBack(senderId, `📞 Өрөө захиалах утас: ${content.hotelPhone}`);
      break;

    // Өмнө илгээсэн картын захиалгын товчнуудыг дэмжинэ.
    case 'BOOK_ROOM_1':
    case 'BOOK_ROOM_2':
    case 'BOOK_ROOM_3':
    case 'BOOK_ROOM_4':
    case 'BOOK_ROOM_5':
    case 'BOOK_ROOM_6':
    case 'BOOK_ROOM_7':
      await sendInfoWithBack(senderId, `Захиалга авахын тулд бидэнтэй холбогдоно уу 📞 ${content.hotelPhone}`);
      break;

    // --- Дэлгүүр (Send Message #2) ---
    case 'MENU_STORE':
      await sendText(senderId, content.store.text);
      for (const img of content.store.images) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, "Үндсэн цэс рүү буцах бол доорх товчийг дарна уу.");
      break;

    // --- Ресторан (Send Message #3 → #9) ---
    case 'MENU_RESTAURANT':
      await sendQuickReplies(senderId, content.restaurant.text, [
        { title: content.restaurant.buttonText, payload: 'MENU_RESTAURANT_MENU' },
        { title: content.backToMenuText, payload: content.backToMenuPayload }
      ]);
      break;

    case 'MENU_RESTAURANT_MENU':
      for (const img of content.restaurant.menuImages) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, "Үндсэн цэс рүү буцах бол доорх товчийг дарна уу.");
      break;

    // --- Караоке (Send Message #17) ---
    case 'MENU_KARAOKE':
      for (const img of content.karaoke.images) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, content.karaoke.text);
      break;

    // --- Фитнес (Send Message #5) ---
    case 'MENU_GYM':
      await sendImage(senderId, content.gym.imageUrl);
      await sendInfoWithBack(senderId, content.gym.text);
      break;

    // --- Тоглоомын төв (Send Message #6) ---
    case 'MENU_PLAYCENTER':
      for (const img of content.playcenter.images) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, content.playcenter.text);
      break;

    // --- Кофе шоп (Send Message #7) ---
    case 'MENU_COFFEE':
      await sendImage(senderId, content.coffee.imageUrl);
      await sendInfoWithBack(senderId, content.coffee.text);
      break;

    // --- Монос газ (Send Message #8) ---
    case 'MENU_GAS':
    case 'MENU_GAS_LOTTERY': // Өмнө илгээсэн товчоор одоогийн мэдээллийг харуулна.
      for (const img of content.gas.images) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, content.gas.text);
      break;

    // --- Хими цэвэрлэгээ (Send Message #11) ---
    case 'MENU_DRYCLEAN':
      await sendText(senderId, content.dryclean.text);
      for (const img of content.dryclean.images) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, "Үндсэн цэс рүү буцах бол доорх товчийг дарна уу.");
      break;

    // --- Бүх холбоо барих дугаар (Send Message #10) ---
    case 'CONTACT_ALL':
      await sendInfoWithBack(senderId, content.contactAll.text);
      break;

    default:
      await sendMainMenu(senderId);
  }
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
