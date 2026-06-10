# დამკრძალავი ბიურო იალქანი — ვებგვერდი

## პირველი გაშვება

### 1. Node.js დაინსტალირება
თუ Node.js არ გაქვთ: https://nodejs.org (გადმოწერეთ LTS ვერსია)

შეამოწმეთ:
```bash
node -v   # უნდა იყოს v18 ან უფრო მაღალი
npm -v
```

### 2. პროექტის გახსნა VS Code-ში
1. გახსენით VS Code
2. File → Open Folder → აირჩიეთ `ialqani` ფოლდერი

### 3. Terminal-ში გაუშვეთ:
```bash
npm install
npm run dev
```

შემდეგ გახსენით: http://localhost:3000

---

## PDF მენიუების დამატება
PDF ფაილები ჩადეთ `public/menus/` ფოლდერში:
- `public/menus/menu-1.pdf`
- `public/menus/menu-2.pdf`
- `public/menus/menu-3.pdf`

მენიუს სახელების შეცვლა: `app/menu/page.tsx` — `menus` მასივი

---

## Vercel-ზე ატვირთვა (უფასო hosting)
1. შექმენით ანგარიში: https://vercel.com
2. დააინსტალირეთ Vercel CLI:
```bash
npm install -g vercel
vercel
```
ან GitHub-ზე ატვირთეთ და Vercel-ს დაუკავშირეთ.

---

## დომენის დაკავშირება
1. იყიდეთ დომენი (namecheap.com ან cloudflare.com)
2. Vercel dashboard → Settings → Domains → დაამატეთ დომენი
3. `app/layout.tsx` და `app/sitemap.ts`-ში შეცვალეთ `ialqani.ge` თქვენს დომენზე

---

## სტრუქტურა
```
ialqani/
├── app/
│   ├── page.tsx          ← მთავარი გვერდი
│   ├── contact/page.tsx  ← კონტაქტი
│   ├── menu/page.tsx     ← მენიუ
│   ├── layout.tsx        ← SEO + font + navbar/footer
│   ├── globals.css       ← ფერები და სტილი
│   ├── sitemap.ts        ← Google sitemap
│   └── robots.ts         ← robots.txt
├── components/
│   ├── Navbar.tsx
│   └── Footer.tsx
└── public/
    └── menus/            ← PDF ფაილები აქ ჩადეთ
```
