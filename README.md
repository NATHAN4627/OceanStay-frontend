# OceanStay Frontend

OceanStay uchun React, TypeScript va MUI asosidagi birinchi UI. Loyiha `burak-react` kabi `react-scripts` bilan ishga tushadi. Sahifalar `src/app/screens`da, umumiy komponentlar `src/app/components`da, demo ma’lumotlari va turlari `src/lib`da.

## Ishga tushirish

Node.js 20 yoki undan yangi versiyasida quyidagi buyruqlarni ishlating.

```sh
npm ci
npm start
npm run build
```

`npm start` dasturni lokal serverda ochadi. `npm run build` production fayllarini `build/` papkasiga yozadi.

## Demo oqimlari

- Bosh sahifada kelish va chiqish sanalarini tanlang. Katalogda mehmonlar soni, xona turi va saralashni o‘zgartiring.
- Xona kartasidagi yurakcha uni **Saved rooms** ro‘yxatiga qo‘shadi. Tanlovlar demo akkaunt identifikatori bo‘yicha brauzerda saqlanadi.
- **Sign in → Use demo account** orqali profilni va **My stays** sahifasini oching. Xona tafsilotlaridan demo xarid tasdiqlangach, xona **Sold** bo‘ladi va xarid tarixda xona nomi, narxi hamda sanalari bilan ko‘rinadi.
- **Admin preview → Open admin demo** bo‘limida xona yaratish, tahrirlash, o‘chirish va foydalanuvchi holatini o‘zgartirish ekranlari bor.

Interfeys ingliz tilida va demo narxlari KRWda. Profil, sessiya, katalog o‘zgarishlari va xaridlar joriy tashrif davomida React xotirasida turadi. Qayta yuklash ushbu demo holatlarini boshlang‘ich qiymatga qaytaradi. Redux, maxsus Context Provider, custom hooklar va backend ulanishi keyingi bosqichga qoldirilgan.
