# Baby Nest — Website

## Fayl strukturu
```
babynest/
├── index.html        ← Ana səhifə
├── css/
│   └── style.css     ← Bütün dizayn
├── js/
│   └── main.js       ← Sifariş məntiqi
└── images/
    ├── logo.png
    ├── unicorn.png
    ├── bee.png
    ├── butterfly.png
    └── turtle.png
```

## Dəyişdirmək lazım olan
1. `js/main.js` — 20-ci sətirdə `babynest@gmail.com` → öz Gmailin
2. `index.html` — Instagram linki → öz linkin
3. `index.html` — WhatsApp nömrəsi → öz nömrən (format: wa.me/994501234567)

## Deploy seçimləri (Pulsuz)

### 1. Netlify Drop (Ən asan — 2 dəqiqə)
1. netlify.com/drop saytına gir
2. `babynest` qovluğunu bütövlükdə sürükle-burax
3. Hazır! Link alırsan: `something.netlify.app`

### 2. GitHub Pages
1. GitHub-da yeni repo aç
2. Bütün faylları yüklə
3. Settings → Pages → main branch seç
4. `username.github.io/babynest` linki alırsan

### 3. Vercel
1. vercel.com → New Project
2. GitHub repo-nu qoş
3. Avtomatik deploy olunur
