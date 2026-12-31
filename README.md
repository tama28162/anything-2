# New year, new me

Video konten vertikal 15 detik untuk Reels, TikTok, dan Shorts, dibangun dengan Remotion.

## Spesifikasi

- Komposisi: `NewYearNewMe`
- Resolusi: 1080×1920
- Frame rate: 30 fps
- Durasi: 450 frame
- Musik: orisinal, 120 BPM, tanpa VO
- Output: `output/new-year-new-me.mp4`

## Menjalankan

```bash
npm install
npm run audio
npm run dev
```

## Memeriksa dan merender

```bash
npm run typecheck
npm run render
```

## Mengubah konten

Edit `src/data/konten.json` untuk mengganti hook, resolusi, caption, CTA, dan jalur audio. Durasi setiap scene diatur di `src/videos/NewYearNewMe.tsx`, sedangkan durasi total diatur di `src/Root.tsx`.
