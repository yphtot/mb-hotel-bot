// Энэ файлыг ЗӨВХӨН НЭГ УДАА, deploy хийсний дараа ажиллуулна.
// Зорилго: Messenger дээр "Get Started" товч болон Мэндчилгээний текстийг идэвхжүүлэх.
//
// Ажиллуулах команд (терминал дээр):
//   PAGE_ACCESS_TOKEN=таны_token node setup.js

const axios = require('axios');
const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;
const profileUrl = 'https://graph.facebook.com/v25.0/me/messenger_profile';
const requestOptions = {
  headers: { Authorization: `Bearer ${PAGE_ACCESS_TOKEN}` },
  timeout: 10000
};

if (!PAGE_ACCESS_TOKEN) {
  console.error("PAGE_ACCESS_TOKEN тохируулаагүй байна!");
  process.exit(1);
}

async function setup() {
  try {
    // 1) Get Started товч идэвхжүүлэх
    await axios.post(
      profileUrl,
      {
        get_started: { payload: "GET_STARTED" }
      },
      requestOptions
    );
    console.log("✅ Get Started товч идэвхжлээ");

    // 2) Мэндчилгээний текст (хэрэглэгч ботоо анх нээхэд харагдана)
    await axios.post(
      profileUrl,
      {
        greeting: [
          { locale: "default", text: "MB Hotel-д тавтай морил! 🏨 Доорх товчийг дараад эхлээрэй." }
        ]
      },
      requestOptions
    );
    console.log("✅ Мэндчилгээний текст идэвхжлээ");

    // 3) Persistent Menu (Messenger дэлгэцийн доод, эсвэл ⋮ товчинд байнга харагдах цэс)
    await axios.post(
      profileUrl,
      {
        persistent_menu: [
          {
            locale: "default",
            composer_input_disabled: false,
            call_to_actions: [
              { type: "postback", title: "🏠 Үндсэн цэс", payload: "MENU_MAIN" },
              { type: "postback", title: "📞 Холбоо барих", payload: "CONTACT_ALL" }
            ]
          }
        ]
      },
      requestOptions
    );
    console.log("✅ Persistent menu идэвхжлээ");

  } catch (error) {
    const status = error.response?.status ?? error.code ?? 'UNKNOWN';
    const metaCode = error.response?.data?.error?.code;
    console.error('Messenger Profile API error:', status, metaCode ?? '');
    process.exitCode = 1;
  }
}

setup();
