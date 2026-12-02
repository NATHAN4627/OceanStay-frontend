# OceanStay Frontend

OceanStay frontend’i React, TypeScript, Material UI, React Router 5 va Redux Toolkit asosida ishlaydi. `react-scripts` loyihani ishga tushiradi va build qiladi.

## Lokal ishga tushirish

Agar backend va frontend papkalari yonma-yon joylashgan bo‘lsa, frontend papkasida `npm run dev` yoki `yarn dev` ishlating. Buyruq kerak bo‘lsa backendni ishga tushiradi va API tayyor bo‘lgach frontendni ochadi. Birinchi ishga tushirishdan oldin ikkala papkada `npm ci` ishlating.

Servislarni alohida terminallarda ham ishga tushirish mumkin.

1. `OceanStay-backend` papkasida MongoDB sozlamalarini tayyorlang va `npm run start:dev` bilan backendni ishga tushiring. Default port `3333`.
2. Backend terminalida `Server runnig on port: 3333` ko‘ringach, `OceanStay-frontend` papkasida `npm start` yoki `yarn start` ishlating. Sayt odatda `http://localhost:3000` da ochiladi.
3. Brauzerda telefon va parol bilan kiring yoki yangi akkaunt oching. Admin paneli bazadagi `ADMIN` roliga ega akkauntdan ochiladi.

Lokal rejimda CRA proxy API so‘rovlarini `http://localhost:3333`ga uzatadi. Backend boshqa manzilda bo‘lsa, frontendning `.env.local` fayliga `REACT_APP_API_URL=http://localhost:3333` kabi manzil yozib, frontendni qayta ishga tushiring. Alohida origin ishlatilganda backenddagi `FRONTEND_URL` brauzer ochgan frontend originiga aniq mos bo‘lsin va CORS cookie jo‘natishga ruxsat bersin. Production’da frontend va API’ni bir origin orqali berish yoki `REACT_APP_API_URL`ni build qilishdan oldin belgilash mumkin.

`BrowserRouter` bilan sahifalar `/admin` va `/rooms` kabi manzillarda ochiladi. Production server frontend sahifalariga brauzer orqali bevosita kirilganda `build/index.html`ni, API so‘rovlariga esa backend javobini qaytarishi kerak. Bir xil originda `GET /orders` uchun bu farqni `Accept` sarlavhasi belgilaydi.

## Papkalar va ma’lumot oqimi

- `src/app/App.tsx` sahifalarni `Switch` orqali ochadi. `screens/roomsPage/index.tsx` katalog va xona tafsilotlari yo‘llarini tanlaydi.
- `src/app/components` ichida umumiy `Navbar`, account menyusi, auth modali, xona kartalari va footer bor. CSS fayllari `src/app/css`da.
- Har bir sahifa `src/app/screens` ichidagi `index.tsx`dan boshlanadi. Masalan, Help bo‘limlari `AboutSection`, `FaqSection` va `StayGuide` komponentlarida. Bir komponent ishlatadigan yordamchi funksiyalar shu komponent faylida turadi.
- `src/app/services` ichidagi `RoomService`, `MemberService`, `OrderService` va `AdminService` class’lari API manzilini `constructor` orqali oladi.
- `src/app/store.ts` Redux store’ni yaratadi. `RoomsList` xonalarni `roomService.getRooms()` bilan oladi va natijani `slice.ts`dagi `setCatalog` orqali saqlaydi. Komponent saqlangan holatni `selector.ts` orqali o‘qiydi.
- `src/app/context/ContextProvider.tsx` `GET /member/info` bilan sessiyani tiklaydi. `useGlobals` sessiya va profil amallarini beradi, `useFavorites` shortlistni brauzerda saqlaydi, `usePurchase` xaridni yuboradi.
- `src/lib` ichida API tiplari, sana va rasm yordamchilari, FAQ hamda namuna ma’lumotlar mavjud. Ekranlar katalog va xarid tarixini API’dan oladi.

## API oqimlari

| Bo‘lim               | OceanStay endpointlari                                                                                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sessiya va profil    | `POST /signup`, `POST /login`, `POST /logout`, `GET /member/info`, `POST /member/update`                                                                                    |
| Katalog va favorites | `GET /room/all`, `GET /room/:id`                                                                                                                                            |
| Xarid va tarix       | `POST /order/room/:id`, `GET /orders`                                                                                                                                       |
| Admin                | `GET /admin/options`, `GET /admin/members`, `POST /admin/members/status/:memberId`, `POST /admin/room/create`, `POST /admin/room/update/:id`, `POST /admin/room/delete/:id` |

Xarid tasdiqlanganda backend xonani `SOLD` holatiga o‘tkazadi. **My stays** backend qaytargan xona ma’lumoti, sanalar va summani ko‘rsatadi. Bu demo xarid oqimi va to‘lov olinmaydi. Favorites xona ID’larini brauzerda saqlaydi va xona tafsilotlarini API’dan oladi.

`npm run typecheck` TypeScript’ni tekshiradi. `npm run build` production fayllarini `build/` papkasiga yig‘adi.

Banner videosi Rogério Casimiro olgan Pexels’dagi qirg‘oq resorti lavhasidan tayyorlangan. [Video manbasi](https://www.pexels.com/video/drone-shot-of-beachfront-resort-7832763/) · [Pexels litsenziyasi](https://www.pexels.com/license/)
