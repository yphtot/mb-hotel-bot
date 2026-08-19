const express = require('express');
const app = express();
app.use(express.json());

const content = require('./content');
const {
  sendText,
  sendImage,
  sendQuickReplies,
  sendCarousel,
  sendMainMenu,
  sendInfoWithBack
} = require('./messenger');

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "manai_nuuts_token_123";

// ===== 1) Facebook Webhook баталгаажуулалт =====
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('WEBHOOK_VERIFIED');
    return res.status(200).send(challenge);
  }
  res.sendStatus(403);
});

// ===== 2) Хэрэглэгчийн мессеж/товч дарсныг хүлээж авах =====
app.post('/webhook', (req, res) => {
  const body = req.body;

  if (body.object === 'page') {
    body.entry.forEach(entry => {
      const event = entry.messaging[0];
      const senderId = event.sender.id;

      if (event.postback) {
        handlePayload(senderId, event.postback.payload);
      } else if (event.message) {
        if (event.message.quick_reply) {
          handlePayload(senderId, event.message.quick_reply.payload);
        } else if (event.message.text) {
          handleFreeText(senderId, event.message.text);
        }
      }
    });
    res.status(200).send('EVENT_RECEIVED');
  } else {
    res.sendStatus(404);
  }
});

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
      await sendInfoWithBack(senderId, "Дээрх өрөөнүүдээс сонголт хийнэ үү 👆");
      break;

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
      await sendInfoWithBack(senderId, " ");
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
      await sendInfoWithBack(senderId, " ");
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
      for (const img of content.gas.images) {
        await sendImage(senderId, img);
      }
      await sendQuickReplies(senderId, content.gas.text, [
        { title: content.gas.buttonText, payload: 'MENU_GAS_LOTTERY' },
        { title: content.backToMenuText, payload: content.backToMenuPayload }
      ]);
      break;

    case 'MENU_GAS_LOTTERY':
      await sendInfoWithBack(senderId, "🎁 Сугалааны дэлгэрэнгүй мэдээллийг холбогдох дугаараар лавлана уу: 89604002");
      break;

    // --- Хими цэвэрлэгээ (Send Message #11) ---
    case 'MENU_DRYCLEAN':
      await sendText(senderId, content.dryclean.text);
      for (const img of content.dryclean.images) {
        await sendImage(senderId, img);
      }
      await sendInfoWithBack(senderId, " ");
      break;

    // --- Бүх холбоо барих дугаар (Send Message #10) ---
    case 'CONTACT_ALL':
      await sendInfoWithBack(senderId, content.contactAll.text);
      break;

    default:
      await sendMainMenu(senderId);
  }
}

// Чөлөөт бичвэр бичихэд — цэс рүү буцаана
async function handleFreeText(senderId, text) {
  await sendMainMenu(senderId);
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
