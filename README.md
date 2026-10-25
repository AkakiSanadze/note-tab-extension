# Note Tab — Chrome Extension

A clean, minimalist, privacy-first note-taking Chrome Extension (Manifest V3).

---

## 🇬🇪 აღწერა (Georgian)

**Note Tab** არის მარტივი და სწრაფი ჩანიშვნების გაფართოება Google Chrome-ისთვის.
შექმნილია ყურადღების გაფანტვის გარეშე სწრაფი ჩანაწერების გასაკეთებლად როგორც Popup ფანჯარაში, ისე სრულ ახალ ტაბში (New Tab).

### შესაძლებლობები
- 📝 **მყისიერი ავტომატური შენახვა**: ყოველი სიმბოლოს შეყვანისას მონაცემები ინახება ლოკალურად (`chrome.storage.local`).
- 🌓 **Dark / Light რეჟიმი**: თემის გადართვა ერთი დაჭერით ან სისტემური პრეფერენციის მიხედვით.
- 🔤 **შრიფტის ზომის რეგულირება**: მარტივი სლაიდერი ტექსტის ზომის შესაცვლელად.
- ↗️ **Open in New Tab**: Popup ფანჯრიდან ერთი დაჭერით სრულ გვერდზე გადასვლა.
- 🗑️ **ჩანაწერის გასუფთავება**: უსაფრთხო წაშლის დადასტურება.
- 🔄 **ვერსიების ავტომატური მართვა**: ყოველ განახლებასა და commit-ზე ვერსიის ნომერი ავტომატურად იზრდება.

---

## 🇬🇧 Features

- **Instant Auto-Save**: All changes are automatically persisted to `chrome.storage.local`.
- **Popup & Full Page**: Use either as a quick toolbar popup or open in full-page mode.
- **Theme Toggle**: Switch between Dark and Light mode anytime.
- **Font Resizing**: Real-time slider to adjust font size from 12px to 60px.
- **Privacy-First**: Zero tracking, zero external requests, all data stays in your browser.
- **Automated Versioning**: Version bumps automatically on every commit/update.

---

## 🚀 ინსტალაცია Chrome-ში (Installation)

1. გადმოწერეთ რეპოზიტორია ან ჩამოტვირთეთ უახლესი Release `.zip` ფაილი.
2. გახსენით Google Chrome და გადადით მისამართზე: `chrome://extensions/`
3. ჩართეთ **Developer mode** (დეველოპერის რეჟიმი) ზედა მარჯვენა კუთხეში.
4. დააჭირეთ ღილაკს **Load unpacked** (ჩატვირთვა).
5. მონიშნეთ პროექტის საქაღალდე.

---

## 🔄 ვერსიების ავტომატური განახლება (Versioning System)

პროექტში ინტეგრირებულია ვერსიის ავტომატური ზრდის მექანიზმი, რათა ყოველ განახლებაზე ვერსიის ნომერი შეიცვალოს:

### 1. ლოკალური Git Hook (`.githooks/pre-commit`)
- ყოველ ჯერზე, როდესაც აკეთებთ `git commit`-ს, სისტემა ამოწმებს ცვლილებებს.
- თუ ვერსია ხელით არ შეგიცვლიათ, Hook ავტომატურად ზრდის patch ვერსიას `manifest.json`-სა და `package.json`-ში (მაგ. `1.1.0` ➡️ `1.1.1`).
- განახლებული ფაილები ავტომატურად ემატება იმავე commit-ში.

### 2. GitHub Actions CI/CD (`.github/workflows/release.yml`)
- `main` შტოზე push-ის დროს GitHub Actions ამოწმებს ვერსიას.
- ავტომატურად აგენერირებს `note-tab-vX.Y.Z.zip` არქივს.
- ქმნის Git Tag-ს და GitHub Release-ს მზა zip ფაილით.

### 3. ხელით ვერსიის მართვის ბრძანებები (NPM Scripts)
თუ გსურთ ვერსიის ხელით მომატება:
```bash
# Patch განახლება (1.1.0 -> 1.1.1)
npm run bump

# Minor განახლება (1.1.0 -> 1.2.0)
npm run bump:minor

# Major განახლება (1.1.0 -> 2.0.0)
npm run bump:major

# არქივის (zip) შექმნა dist/ საქაღალდეში
npm run pack
```

---

## 📁 სტრუქტურა (Project Structure)

```text
├── manifest.json              # Chrome Extension Manifest V3 კონფიგურაცია
├── popup.html / popup.js / popup.css   # Popup ფანჯრის ინტერფეისი და ლოგიკა
├── newtab.html / script.js / styles.css # სრული გვერდის ინტერფეისი და ლოგიკა
├── options.html / options.js  # პარამეტრების გვერდი
├── icon-16.png / icon-48.png / icon-128.png # ლოგოები
├── scripts/
│   ├── bump-version.js        # ვერსიის ავტომატური ზრდის სკრიპტი
│   └── pack.js                # გაფართოების zip-ში შეფუთვის სკრიპტი
├── .githooks/
│   └── pre-commit             # Git hook ავტო-ვერსიონირებისთვის
└── .github/workflows/
    └── release.yml            # GitHub Actions ავტომატური Release & Tagging
```

---

## 📄 ლიცენზია
MIT License
