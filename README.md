# 🎮 PintuVerse

A browser-based game hub by **Pintu Kumar**: 15 games, one player profile, coins, XP, daily rewards and a leaderboard, with a Christmas theme.

**Live demo:** https://pintuversegame.vercel.app

## 🕹️ Games

| Game | What you do |
|---|---|
| 🎲 Ludo Star | Classic dice game with 2–3 players or against the computer |
| 🐍 Snake Rush | Eat apples and avoid your own tail |
| 🏍️ Moto Rider Pro | Highway bike racing through traffic |
| 🏏 Cricket Stars Memory | Flip cards and match cricket stars |
| ➕ Math Blitz | Solve as many sums as possible in 45 seconds |
| ❌ Tic-Tac-Toe | Five rounds against the CPU |
| 🔍 Number Detective | Find the hidden number in few attempts |
| 🏁 Rider Pro Rivals | Grand Prix racing with missiles, nitro and speed pads |
| 🐤 Sky Flap | Fly through the pipes |
| 🎨 Color Trick | Decide whether the word matches its colour |
| 🧱 Brick Breaker | Six levels with power-ups and combos |
| 🔢 2048 Merge | Slide and merge number tiles |
| ♛ Chess | Play the computer or a friend |
| 💣 Minesweeper | Clear the field without hitting a mine |
| 🍉 Fruit Slash | Swipe or use arrow keys to slice fruit and dodge bombs |

Difficulty levels: Easy, Medium, Hard and Legend.

## ✨ Features

- Create an account with a name and 4-digit PIN (with captcha), or play as a guest
- Coins, XP, player levels and personal best scores
- Daily reward streak, lucky spin wheel and daily quests
- Leaderboard (overall, coins and per game)
- Player profile with avatars, banners and play history
- Christmas intro, animated scenery and seasonal mini-event
- Responsive layout for mobile and desktop
- Optional Firebase backend, including online Tic-Tac-Toe

## 🛠️ Tech Stack

- HTML5, CSS3, JavaScript
- React (bundled production build) with [HTM](https://github.com/developit/htm), so no build step
- GSAP for animation
- `localStorage` for offline data
- Firebase Auth and Firestore (optional)
- Vercel for hosting

## 🚀 Run Locally

No installation or build is needed.

```bash
git clone https://github.com/pintukumaryadavji/PintuVerseGame.git
cd PintuVerseGame
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

## 📁 Project Structure

```
PintuVerseGame/
├── index.html          # Entry point and script load order
├── css/                # Core styles, home and intro themes, effects
├── images/             # Banners and artwork
└── js/
    ├── app.js          # Root React component
    ├── core/           # Game catalog, storage, audio, helpers
    ├── games/          # One folder per game
    ├── ui/             # Screens, profile, leaderboard, login
    ├── features/       # Rewards, Christmas event, login helpers
    ├── services/       # Firebase setup
    ├── effects/        # Snow, parallax and other visuals
    ├── intro/          # Intro overlay
    ├── data/           # Embedded image data
    └── vendor/         # React, ReactDOM, HTM, GSAP
```

Scripts share the global scope, so keep their order in `index.html`.

## 🔥 Firebase Setup (Optional)

By default the app runs offline and data stays in your browser. To enable cloud accounts:

1. Create a Firebase project.
2. Enable Email/Password authentication and Firestore.
3. Paste your web config into `PV_CONFIG.firebase` in `js/services/firebase.js`.
4. Write Firestore security rules before making it public.

## 👤 Author

**Pintu Kumar** · [@pintukumaryadavji](https://github.com/pintukumaryadavji)

## 🤝 Contributors

- **Rishav Ranjan** · [@rishavranjan07](https://github.com/rishavranjan07)
- **Keshav Mishra** . [@keshavmishra45](https://github.com/KeshavMishra45)
