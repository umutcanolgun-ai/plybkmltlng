# Zeela Ventures Marketing Playbook

TR/EN dil desteğiyle Marketing Playbook sitesi.

## Kurulum

```bash
npm install
npm run dev
```

## İçerik Yapısı

```
public/
  content/
    b1.json - b15.json     ← Türkçe içerikler (buraya koyun)
    en/
      b1.json - b15.json   ← İngilizce içerikler (hazır)
    glossary.json           ← Sözlük (buraya koyun)
    references.json         ← Kaynakça (buraya koyun)
    search-index.json       ← Arama indeksi (buraya koyun)
```

## TR İçerikleri Eklemek

Mevcut playbook reponuzdan şu dosyaları kopyalayın:
- `public/content/b1.json` ... `b15.json`
- `public/content/glossary.json`
- `public/content/references.json`
- `public/content/search-index.json`

## Vercel Deploy

1. GitHub'a push edin
2. vercel.com/new → repo seç → Deploy
