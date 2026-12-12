const axios = require('axios');
const content = require('./content');

const { PAGE_ACCESS_TOKEN, PAGE_ID } = process.env;

// Facebook Send API руу дурын мессеж илгээх түгээмэл функц
async function callSendAPI(senderId, messageData) {
  try {
    await axios.post(
      `https://graph.facebook.com/v25.0/${PAGE_ID}/messages`,
      {
        recipient: { id: senderId },
        messaging_type: "RESPONSE",
        message: messageData
      },
      { headers: { Authorization: `Bearer ${PAGE_ACCESS_TOKEN}` }, timeout: 10000 }
    );
  } catch (error) {
    const status = error.response?.status ?? error.code ?? 'UNKNOWN';
    const metaCode = error.response?.data?.error?.code;
    console.error('Send API error:', status, metaCode ?? '');
  }
}

// Энгийн текст мессеж
function sendText(senderId, text) {
  return callSendAPI(senderId, { text });
}

// Зураг мессеж
function sendImage(senderId, imageUrl) {
  return callSendAPI(senderId, {
    attachment: { type: "image", payload: { url: imageUrl, is_reusable: true } }
  });
}

// Quick Reply товчнуудтай мессеж (цэс шиг харагдана)
function sendQuickReplies(senderId, text, options) {
  const quickReplies = options.map(opt => ({
    content_type: "text",
    title: opt.title,
    payload: opt.payload
  }));
  return callSendAPI(senderId, { text, quick_replies: quickReplies });
}

// Carousel (Generic Template) — өрөөнүүд шиг зурагтай сонголтууд гаргах
function sendCarousel(senderId, items) {
  const elements = items.map(item => {
    const element = {
      title: item.title,
      subtitle: item.subtitle,
      image_url: item.imageUrl
    };

    if (item.buttonText && item.buttonPayload) {
      element.buttons = [{
        type: "postback",
        title: item.buttonText,
        payload: item.buttonPayload
      }];
    }

    return element;
  });

  return callSendAPI(senderId, {
    attachment: {
      type: "template",
      payload: {
        template_type: "generic",
        elements
      }
    }
  });
}

// Нэг товчтой Button Template (жишээ: "Menu" линк нээх)
function sendButtonTemplate(senderId, text, buttonText, url) {
  return callSendAPI(senderId, {
    attachment: {
      type: "template",
      payload: {
        template_type: "button",
        text,
        buttons: [{ type: "web_url", title: buttonText, url }]
      }
    }
  });
}

// Үндсэн цэсийг илгээх
function sendMainMenu(senderId) {
  return sendQuickReplies(senderId, content.mainMenuText, content.mainMenu);
}

// Мэдээллийн ард нь "Буцах" товч нэмж явуулах туслах функц
async function sendInfoWithBack(senderId, text) {
  await sendQuickReplies(senderId, text, [
    { title: content.backToMenuText, payload: content.backToMenuPayload }
  ]);
}

module.exports = {
  sendText,
  sendImage,
  sendQuickReplies,
  sendCarousel,
  sendButtonTemplate,
  sendMainMenu,
  sendInfoWithBack
};
