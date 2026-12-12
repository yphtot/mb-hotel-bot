# MB Hotel Messenger Bot — Үнэгүй, ManyChat-той адилхан цэсэн бот

Энэ бот таны ManyChat flow-той адил ажиллана:
- Get Started дарахад мэндчилгээ + зураг гарна
- Үндсэн цэс (9 сонголт: Зочид буудал, Дэлгүүр, Ресторан, Караоке, Фитнес, гэх мэт)
- Зочид буудал сонговол өрөөнүүдийн зурагт carousel гарна (яг л таны ManyChat шиг)
- Бусад бүх салбар (Дэлгүүр, Ресторан, Караоке гэх мэт) тус тусдаа мэдээлэлтэй
- Хаана ч байсан "🔙 Үндсэн цэс рүү буцах" товчоор буцах боломжтой

## Файлын бүтэц
| Файл | Зорилго |
|---|---|
| `content.js` | **Чи ЗӨВХӨН ЭНД засна** — бүх текст, зураг, үнэ, утасны дугаар |
| `messenger.js` | Facebook Send API-руу мессеж явуулах туслах функцууд (энд хүрэх шаардлагагүй) |
| `index.js` | Webhook + цэсний routing логик (шинэ салбар нэмэхээс бусад тохиолдолд хүрэх шаардлагагүй) |
| `setup.js` | Нэг удаа ажиллуулж Get Started товч, Persistent menu идэвхжүүлэх |

---

## 1-р алхам: Өөрийн мэдээллээ бэлдэх
`content.js` файлыг нээгээд:
- Бүх `"ЗУРГИЙН_ЛИНК_..."` хэсгийг бодит зургийн URL-ээр солино (жишээ нь `ЗУРГИЙН_ЛИНК_13`, `ЗУРГИЙН_ЛИНК_13b`, `ЗУРГИЙН_ЛИНК_13c` гэх мэт — тоо/үсэг нь зөвхөн тэмдэглэгээ, эрэмбийг ялгах зорилготой, бодит линк л чухал)
- Дараах хэсгүүдэд ManyChat flow-той адилхан **олон зурагтай** болгосон (`images: []` array): Дэлгүүр (4), Ресторан menu (10), Караоке (5), Тоглоомын төв (9), Монос газ (3), Хими цэвэрлэгээ (3) — хэрэгтэй бол нэмж/хасаж болно
  - Зурагаа Facebook Page-дээ оруулаад, зураг дээр right-click → "Copy image address" гэж болно
  - Эсвэл imgur.com, cloudinary.com зэрэгт үнэгүй upload хийж линк авна
- Утасны дугаар, үнэ, ажиллах цагаа өөрийн бодит мэдээллээр солино

## 2-р алхам: GitHub-д тавих
Шинэ repository үүсгэж (`mb-hotel-bot` гэх мэт нэрээр), доорх бүх файлыг upload хийнэ:
`index.js`, `messenger.js`, `content.js`, `setup.js`, `package.json`

## 3-р алхам: Render.com дээр үнэгүй host хийх
1. render.com → GitHub-аараа нэвтэрнэ
2. "New +" → "Web Service" → repo-гоо холбоно
3. Тохиргоо:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. "Environment" хэсэгт нэмнэ:
   - `VERIFY_TOKEN` = өөрийн үүсгэсэн урт, санамсаргүй утга
   - `PAGE_ACCESS_TOKEN` = Facebook Developers → Messenger Settings → Access Tokens
   - `META_APP_SECRET` = тухайн Meta аппын App Secret
   - `PAGE_ID` = холбох Facebook Page-ийн ID (MB Hotel: `212842479418948`)
5. Deploy хийхэд URL өгнө: `https://mb-hotel-bot-xxxx.onrender.com`

## 4-р алхам: Facebook Webhook холбох
1. developers.facebook.com → App-аа сонго → Messenger → Settings → Webhooks
2. Callback URL: `https://mb-hotel-bot-xxxx.onrender.com/webhook`
3. Verify Token: Render дээр тохируулсан яг ижил `VERIFY_TOKEN`
4. Subscribe хийх fields: `messages`, `messaging_postbacks`. Дараа нь аппыг тухайн Page-д subscribe хийнэ.

## 5-р алхам: Get Started товч идэвхжүүлэх (НЭГ УДАА)
Компьютер дээрээ (эсвэл Render-ийн Shell дээр):
```bash
npm install
PAGE_ACCESS_TOKEN=таны_page_access_token node setup.js
```
Энэ нь Get Started товч, мэндчилгээ, Persistent menu-г идэвхжүүлнэ.

## 6-р алхам: Турших
Аппын туршилтын эрхтэй аккаунтаар Facebook Page руу орж "Get Started" дарна. Үндсэн цэс, өрөөний карт, «Зураг» товч, буцах товчийг шалгана. ManyChat ажиллаж байгаа бол шинэ аппын тестийг дуусгасны дараа үндсэн хариулагчийг шилжүүлнэ.

---

## Шинэ салбар/цэс нэмэх (жишээ: "Сунгах" гэсэн шинэ товч)
1. `content.js`-д шинэ мэдээлэл нэмнэ, жишээ:
   ```js
   sauna: { text: "🧖 САУНА\n\nАжиллах цаг: 10:00-22:00\n📞 89604010" }
   ```
2. `content.js`-ийн `mainMenu` жагсаалтад товч нэмнэ:
   ```js
   { title: "🧖 Сауна", payload: "MENU_SAUNA" }
   ```
3. `index.js`-ийн `handlePayload` дотор case нэмнэ:
   ```js
   case 'MENU_SAUNA':
     await sendInfoWithBack(senderId, content.sauna.text);
     break;
   ```

## Анхаарах зүйл
- App "Development" горимд байхад зөвхон Admin/Tester эрхтэй хүн бодтой ажиллана
- Олон нийтэд нээх бол App Review хийж `pages_messaging` permission батлуулна
- Render Free tier идэвхгүй үед унтардаг тул анхны мессежинд ~30 сек саатал гарна
- Зургийн URL-үүд заавал НЭЭЛТТЭЙ, public байх ёстой — эс бөгөөс carousel харагдахгүй
