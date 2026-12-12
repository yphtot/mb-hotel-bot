// ==========================================================
// ЭНД ЗӨВХӨН ӨӨРИЙН МЭДЭЭЛЛЭЭ ЗАСНА (текст бүгд ManyChat-с шууд авсан бодит дата)
// Зургууд чиний ManyChat-ийн S3 санд байгаа бодит линкүүд орсон.
// ==========================================================

module.exports = {
  // Хэрэглэгч "Get Started" дарахад анх харагдах мессеж (Send Message #19)
  welcome: {
    imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_57880a1aab5ad9080c5a8d53563471c7.jpg",
    text: "👋 Сайн байна уу!\nMB Hotel-д тавтай морил. Та ямар мэдээлэл авахыг хүсэж байна вэ?",
    buttons: [
      { title: "⚡ Үйлчилгээ", payload: "MENU_MAIN" },
      { title: "📞 Холбоо барих", payload: "CONTACT_ALL" }
    ]
  },

  // Үндсэн цэс (Send Message #1)
  mainMenuText: "Манай MB Hotel нь дараах үйлчилгээнүүдийг санал болгож байна.\nТа сонирхож буй үйлчилгээгээ сонгоно уу 👇",
  mainMenu: [
    { title: "🏨 Зочид буудал", payload: "MENU_HOTEL" },
    { title: "🛍 Дэлгүүр", payload: "MENU_STORE" },
    { title: "🍽 Ресторан", payload: "MENU_RESTAURANT" },
    { title: "🎤 Караоке", payload: "MENU_KARAOKE" },
    { title: "🏃 Фитнес", payload: "MENU_GYM" },
    { title: "🎪 Тоглоомын төв", payload: "MENU_PLAYCENTER" },
    { title: "☕ Кофе шоп", payload: "MENU_COFFEE" },
    { title: "⛽ Монос газ", payload: "MENU_GAS" },
    { title: "✨ Хими цэвэрлэгээ", payload: "MENU_DRYCLEAN" }
  ],

  // Зочид буудлын мэдээлэл (Send Message #20)
  hotel: {
    text: "🏨 ЗОЧИД БУУДАЛ\n\nОнцлог: Таны алтан цаг, үнэт хоромд санаа тавин Ресторан, Хурлын зал, ВИП өрөө, Супермаркет, Кофе шоп, Фитнес, Караоке, Тоглоомын төв зэрэг цогц үйлчилгээ үзүүлж байна.\n\nАжиллах цаг: 24 цаг ⏰\n📞 Холбоо барих: 77220422",
    buttonText: "💰 Үнийн мэдээлэл"
  },

  // Зочид буудлын өрөөнүүд (carousel - Generic Template, Send Message #21)
  hotelRooms: [
    {
      title: "Стандарт 1 ортой өрөө",
      subtitle: "Standard double room. Үнэ: 189.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_2bf84948a655e2089fe2bf5aef736456.png",
      buttonText: "🖼️ Зураг",
      buttonPayload: "MENU_HOTEL_ROOM_PHOTOS"
    },
    {
      title: "Стандарт 2 ортой өрөө",
      subtitle: "Standard twin room. Үнэ: 199.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_96e71cfe0446a96ecb2eebbc29d7d416.png"
    },
    {
      title: "Стандарт 3 ортой өрөө",
      subtitle: "Standard triple room. Үнэ: 219.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_19a769c7add9358333cf3d1b803ff9ee.png"
    },
    {
      title: "Өргөн 2 ортой өрөө",
      subtitle: "Superior twin room. Үнэ: 269.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_da5fe2fbf80a1c52722b7516f394ea8c.png"
    },
    {
      title: "Хагас люкс өрөө",
      subtitle: "Superior double room. Үнэ: 299.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_6d553e6fd90f5551a009d7118acbc367.png"
    },
    {
      title: "Бүтэн люкс өрөө",
      subtitle: "Deluxe suite. Үнэ: 349.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_99a0d83d9b31fef64cf070ce236d8af7.png"
    },
    {
      title: "Ерөнхийлөгчийн өрөө",
      subtitle: "Presidential room. Үнэ: 550.000₮",
      imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_d68b639bc2ae6c0dd15b7803de443686.png"
    }
  ],
  hotelRoomPhotos: [
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_c50744ad722bf05cc875cd04eb5da78b.png",
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_f3320213f08b7b09df50ef2c4e334abb.png",
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_50c85c3949ea20825ad2046b2ef4db7c.png",
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_90d780756d4feeca2ce36850e48b89e1.png",
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_b7abd1ced1e49c7a8fb0b99b790b416d.png",
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_752d2544536289d2c074f68f32bb0313.png",
    "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_54d1fbf222ca845638ce5cd5aece20bd.png"
  ],
  hotelPhone: "77220422",

  // Дэлгүүрийн мэдээлэл (Send Message #2)
  store: {
    text: "🛍 ХҮНСНИЙ ДЭЛГҮҮР\n\nШинэхэн жимсийг хамгийн хямдаар!\n🍎 7 хоног бүр шинэ жимс ирдэг.\n\nАжиллах цаг: 08:00-23:00\n📞 Кассын дугаар: 99446776",
    images: [
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_2ab0700b2e5b77cd54e010a367a5b7db.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_95247e12e2dbb7d3f9d4a5e9e766a817.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_22a3daf2a419d2dd952cdffedea0a8fa.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_c25ca4d356daa7f2fb681166664fb04a.jpg"
    ]
  },

  // Ресторан (Send Message #3)
  restaurant: {
    text: "🍽 РЕСТОРАН\n\nАзи - Монгол хоол 🍜\n90 хүртэлх хүний хурал, сургалтын танхимтай.\n\nАжиллах цаг: 08:00-00:00\n📞 Холбоо барих: 89604001",
    buttonText: "🍔 MENU",
    // "MENU" товч дарахад ManyChat шиг зурган цэс (Send Message #9) илгээнэ
    menuImages: [
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_de8d55f708e0ab39d15cfb05ecb482c7.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_c3ece756144906ef7c333e9deb53fec6.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_ccf8d8d24e97d819bccdee3757829f02.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_e783936e830f91b6d1107e2c64562788.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_7ef83bdc27ea8b5c5753a0181709bbca.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_87599add0fc9f37936a5e0b0d44b266b.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_c40dc072f4f0d2223a8557f1b83612b3.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_c4581eeee5e2520db2c91e8adef42848.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_f7f0b908ca951435412c14154397e91e.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_dca742959d4731fc1c6e9bb5bf0ec38b.jpg"
    ]
  },

  // Караоке (Send Message #17)
  karaoke: {
    text: "🎤 КАРАОКЕ\n\n⏰ Ажиллах цаг: 16:00-02:00\n\n📞 Холбоо барих: 89604003",
    images: [
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_731dcd4d8ba423887ee86d8e8360b19b.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_d65c80218904749cd9331f83097b34bd.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_0065818dec71683c759b402ea3c1852f.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_82ee5ea012e233431211b6c3067e247a.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_75e93f47eeecc83e22da854aa38ecbe3.jpg"
    ]
  },

  // Фитнес (Send Message #5)
  gym: {
    text: "🏃 ФИТНЕС\n\n⏰ Ажиллах цаг: 06:00-22:00\n📞 Холбоо барих: 99078638",
    imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_3f7272a255fd5febe3b8418cabe81b62.jpg"
  },

  // Тоглоомын төв (Send Message #6)
  playcenter: {
    text: "🎪 ТОГЛООМЫН ТӨВ\n\n30 хүртэлх хүүхдийн төрсөн өдрийн зал (Birthday hall) 🎂\nЧөлөөт цагаараа тоглох тоглоомын төв.\n\n⏰ Ажиллах цаг: 11:00-19:30\n(Лхагва гарагт амарна)\n📞 Холбоо барих: 89604005, 80269988",
    images: [
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_e75b6ea993ce761cc5190c295693ca27.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_a70bcbddde4a2f6f2eaaa947aa643aa9.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_d8f7173edad5aee6e9d488564a16b693.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_64d281cae77ffd883433d77a0945b6a2.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_26d8e9363d420a2849ab20193ae159da.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_03b708616a4aee4d443063e4cb20dcd6.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_47fbc825320161d900084958398564d7.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_cb8cdb8e3e272cd1e6b56cb0fdf9c2bd.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_8b4e525500fe6bbc79fe3ff79313bd75.jpg"
    ]
  },

  // Кофе шоп (Send Message #7)
  coffee: {
    text: "☕ КОФЕ ШОП\n\nОлон улсын франчайз Café Capsule-ийн салбар — Café Capsule Bayankhongor\n\n⏰ Ажиллах цаг: 07:00-20:00\n📞 Менежерийн дугаар: 80593382",
    imageUrl: "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_77ddbf60a2d75e7ece93d43d61bb128b.png" // үнийн жагсаалтын зураг
  },

  // Монос газ (Send Message #8)
  gas: {
    text: "⛽ МОНОС ГАЗ\n\nАхуйн болон авто машины хийгээр цэнэглэх станц.\nМөн газ, газын плита, галын хор, галын аюулгүй байдлын самбар болон бусад хэрэгслийн худалдаа.\n\n🎁 2026.09.01 хүртэл сугалаат худалдаа зарласан байна!\nАзтан: Мустанг-5 мотоцикль, батарейтэй хөлдөөгч, аяллын эрх, бусад...\n\n⏰ Ажиллах цаг: 09:00-21:00\n📞 Холбоо барих: 89604002",
    images: [
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_00e908cfacfa164ce54bd00a408dbf49.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_c658cc8b7d9c7a2f0ed23cd103eab375.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_678622c01b2743dd13a58ef1d52e9f40.jpg"
    ]
  },

  // Хими цэвэрлэгээ (Send Message #11)
  dryclean: {
    text: "✨ ХИМИ ЦЭВЭРЛЭГЭЭ\n\nСолонгос технологийн хуурай хими цэвэрлэгээ\n\n📞 Холбоо барих: 80139757",
    images: [
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_f1a7e283a98537d2b28f48df22b371b1.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_85a5e237ee053f2b2b047f84476dc41a.jpg",
      "https://manybot-thumbnails.s3.eu-central-1.amazonaws.com/fb212842479418948/ca/big_57d22ff181eaac8103c4574ae6dec207.jpg"
    ]
  },

  // Бүх холбоо барих дугаар нэгтгэсэн (Send Message #10)
  contactAll: {
    text: "📞 ХОЛБОО БАРИХ ДУГААРУУД\n\n🏨 Зочид буудал: 77220422\n🍽 Ресторан: 89604001\n🛍 Хүнсний дэлгүүр: 99446776\n☕ Кофе шоп: 80593382\n🎤 Караоке: 89604003\n🎪 Тоглоомын төв: 89604005\n⛽ Монос газ: 89604002"
  },

  // Ерөнхий "буцах" товч
  backToMenuText: "🔙 Үндсэн цэс",
  backToMenuPayload: "MENU_MAIN"
};
