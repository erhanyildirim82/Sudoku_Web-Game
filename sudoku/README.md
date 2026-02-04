# Sudoku - Free Online Puzzle Game

A classic Sudoku puzzle game built with pure Vanilla JavaScript. No frameworks, no dependencies, no server required - just open and play!

![Sudoku](images/sudoku.png)

## Features

- **Infinite Puzzles**: Procedurally generated puzzles using backtracking algorithm
- **4 Difficulty Levels**: Easy, Medium, Hard, Expert
- **Unique Solutions**: Every puzzle is guaranteed to have exactly one solution
- **Mobile Friendly**: Responsive design with custom numpad for touch devices
- **Keyboard Support**: Full keyboard navigation and input
- **Timer & Error Tracking**: Track your solving time and mistakes (max 3 errors)
- **Hint System**: Get help when you're stuck
- **Best Times**: Local storage saves your best times per difficulty
- **Social Sharing**: Share your scores on Twitter, WhatsApp, LinkedIn
- **Score Card Download**: Download shareable score images

## How to Play

1. Select a difficulty level
2. Click/tap a cell to select it
3. Use the numpad or keyboard (1-9) to enter numbers
4. Use arrow keys to navigate between cells
5. Press Delete/Backspace or 0 to clear a cell
6. Complete the puzzle before making 3 errors!

## Technical Details

### Algorithm

The game uses a **Backtracking Algorithm** for puzzle generation:

1. **Seed Generation**: Diagonal 3x3 boxes (Box 0, 4, 8) are filled randomly first - they don't share rows or columns, so any valid arrangement works
2. **Grid Completion**: Backtracking solver fills the remaining cells
3. **Hole Digging**: Numbers are removed strategically while ensuring the puzzle maintains a unique solution

### Difficulty Settings

| Level  | Clues | Empty Cells |
|--------|-------|-------------|
| Easy   | 38    | 43          |
| Medium | 32    | 49          |
| Hard   | 26    | 55          |
| Expert | 22    | 59          |

### Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Grid layout, CSS animations, responsive design
- **Vanilla JavaScript (ES6+)**: No frameworks or libraries
- **localStorage**: Persistent best times storage
- **Google Fonts**: Press Start 2P & VT323 for retro arcade aesthetic

### CSS Grid Architecture

The 9x9 board uses a flattened 81-cell grid structure. Box borders are created using `nth-child` selectors:

```css
/* Vertical box borders (every 3rd column) */
.cell:nth-child(3n) { border-right: 3px solid #39ff14; }

/* Horizontal box borders (rows 3 and 6) */
.cell:nth-child(n+19):nth-child(-n+27),
.cell:nth-child(n+46):nth-child(-n+54) {
    border-bottom: 3px solid #39ff14;
}
```

### File Structure

```
sudoku/
├── index.html          # Main game page
├── game.js             # Game logic & puzzle generator
├── share.js            # Social sharing functions
├── README.md           # This file
└── images/
    ├── sudoku.png              # Game preview image
    └── background-pattern.jpg  # Score card background
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome for Android)

## Offline Play

The game works completely offline after initial load. No internet connection required for gameplay.

## License

This project is open source. Feel free to use, modify, and distribute.

---

# Sudoku - Ücretsiz Online Bulmaca Oyunu

Saf Vanilla JavaScript ile geliştirilmiş klasik bir Sudoku bulmaca oyunu. Framework yok, bağımlılık yok, sunucu gerekmiyor - sadece aç ve oyna!

## Özellikler

- **Sonsuz Bulmaca**: Backtracking algoritması ile prosedürel olarak üretilen bulmacalar
- **4 Zorluk Seviyesi**: Kolay, Orta, Zor, Uzman
- **Benzersiz Çözümler**: Her bulmacanın tek bir çözümü olması garanti
- **Mobil Uyumlu**: Dokunmatik cihazlar için özel numpad ile responsive tasarım
- **Klavye Desteği**: Tam klavye navigasyonu ve girişi
- **Zamanlayıcı & Hata Takibi**: Çözüm sürenizi ve hatalarınızı takip edin (maksimum 3 hata)
- **İpucu Sistemi**: Takıldığınızda yardım alın
- **En İyi Süreler**: localStorage ile zorluk seviyesine göre en iyi süreleriniz kaydedilir
- **Sosyal Paylaşım**: Skorlarınızı Twitter, WhatsApp, LinkedIn'de paylaşın
- **Skor Kartı İndirme**: Paylaşılabilir skor görselleri indirin

## Nasıl Oynanır

1. Bir zorluk seviyesi seçin
2. Seçmek için bir hücreye tıklayın/dokunun
3. Sayı girmek için numpad veya klavyeyi (1-9) kullanın
4. Hücreler arasında gezinmek için ok tuşlarını kullanın
5. Hücreyi temizlemek için Delete/Backspace veya 0 tuşuna basın
6. 3 hata yapmadan bulmacayı tamamlayın!

## Teknik Detaylar

### Algoritma

Oyun, bulmaca üretimi için **Backtracking (Geri İzleme) Algoritması** kullanır:

1. **Tohum Oluşturma**: Köşegen üzerindeki 3x3 kutular (Kutu 0, 4, 8) önce rastgele doldurulur - satır veya sütun paylaşmadıkları için herhangi bir geçerli düzenleme çalışır
2. **Izgara Tamamlama**: Backtracking çözücü kalan hücreleri doldurur
3. **Delik Açma**: Bulmacanın benzersiz çözümünü koruyarak sayılar stratejik olarak kaldırılır

### Zorluk Ayarları

| Seviye | İpucu | Boş Hücre |
|--------|-------|-----------|
| Kolay  | 38    | 43        |
| Orta   | 32    | 49        |
| Zor    | 26    | 55        |
| Uzman  | 22    | 59        |

### Teknoloji Yığını

- **HTML5**: Semantik işaretleme
- **CSS3**: Grid düzeni, CSS animasyonları, responsive tasarım
- **Vanilla JavaScript (ES6+)**: Framework veya kütüphane yok
- **localStorage**: Kalıcı en iyi süre depolama
- **Google Fonts**: Retro arcade estetiği için Press Start 2P & VT323

### CSS Grid Mimarisi

9x9 tahta, düzleştirilmiş 81 hücreli bir grid yapısı kullanır. Kutu kenarlıkları `nth-child` seçicileri ile oluşturulur:

```css
/* Dikey kutu kenarlıkları (her 3. sütun) */
.cell:nth-child(3n) { border-right: 3px solid #39ff14; }

/* Yatay kutu kenarlıkları (3. ve 6. satırlar) */
.cell:nth-child(n+19):nth-child(-n+27),
.cell:nth-child(n+46):nth-child(-n+54) {
    border-bottom: 3px solid #39ff14;
}
```

### Dosya Yapısı

```
sudoku/
├── index.html          # Ana oyun sayfası
├── game.js             # Oyun mantığı ve bulmaca üretici
├── share.js            # Sosyal paylaşım fonksiyonları
├── README.md           # Bu dosya
└── images/
    ├── sudoku.png              # Oyun önizleme görseli
    └── background-pattern.jpg  # Skor kartı arka planı
```

## Tarayıcı Desteği

- Chrome (önerilen)
- Firefox
- Safari
- Edge
- Mobil tarayıcılar (iOS Safari, Android Chrome)

## Çevrimdışı Oyun

Oyun, ilk yüklemeden sonra tamamen çevrimdışı çalışır. Oyun için internet bağlantısı gerekmez.

## Lisans

Bu proje açık kaynaklıdır. Kullanmak, değiştirmek ve dağıtmakta özgürsünüz.

---

*Powered by Pixcodream*
