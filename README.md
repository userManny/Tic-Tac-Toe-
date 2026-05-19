

- 🔗 [Live App](https://tic-tac-toe-delta-ruby-92.vercel.app/)
- 💻 [GitHub Repo](hhttps://github.com/userManny/Tic-Tac-Toe-)

# Tic Tac Toe Game 🎮

A modern Tic Tac Toe game built using React.js with:

- 🤖 AI Mode (Minimax Algorithm)
- 👥 Two Player Mode
- ✨ Modern Neon UI
- ⚡ Smooth Animations
- 🧠 Unbeatable AI

---

## 📸 Preview

### Dashboard
![Dashboard](./public/Screenshots/Dashboard.png)

### AI Mode
![Users Page](./public/Screenshots/AI-Mode.png)

### Two Player Mode
![Users Card](./public/Screenshots/TwoPlayerMode.png)

# 🚀 Features

## 👥 Two Player Mode
- Play with a friend locally
- Turn indicator
- Winner detection
- Draw detection
- Reset game option

---

## 🤖 AI Mode
- Play against an unbeatable AI
- Built using the Minimax Algorithm
- AI evaluates future game states
- Depth-based scoring for smarter gameplay
- AI thinking delay for realistic feel

---

# 🧠 AI Logic

The AI uses the **Minimax Algorithm** to:

- Simulate all possible future moves
- Evaluate best outcomes
- Block player wins
- Choose optimal moves
- Never lose

### Score System

```js
if(result==="O") return 10-depth;
if(result==="X") return depth-10;
if(result==="Draw") return 0;
```
#### This allows the AI to:

- Prefer faster wins
- Delay losses
- Play optimally

# 🛠️ Tech Stack

- React.js
- JavaScript
- CSS3

---

# 📂 Project Structure

```bash
src/
│
├── Components/
│   ├── AI/
│   │   ├── AI.jsx
│   │   └── AI.css
│   │
│   ├── TwoPlayer/
│   │   ├── TwoPlayer.jsx
│   │   └── TwoPlayer.css
│
├── App.jsx
├── App.css
└── main.jsx
```

---

# 🎨 UI Features

- Dark Neon Theme
- Responsive Layout
- Hover Effects
- Glow Animations
- Smooth Transitions

---

# 📸 Game Modes

## AI Mode
Play against an unbeatable AI powered by Minimax.

## Two Player Mode
Classic Tic Tac Toe for two players.

---

# ▶️ Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/userManny/Tic-Tac-Toe-.git
```

---

## 2. Navigate to Project

```bash
cd tic-tac-toe
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Run Development Server

```bash
npm run dev
```

---

# 📚 Concepts Learned

This project helped in learning:

- React State Management
- Conditional Rendering
- Component Architecture
- Recursion
- Backtracking
- Minimax Algorithm
- Game Tree Search
- AI Decision Making

---

# 🔥 Future Improvements

- Winning line highlight
- Sound effects
- Difficulty levels
- Scoreboard
- Mobile responsiveness improvements
- React Router integration
- Online multiplayer

---

# 👨‍💻 Author
**Maneesh Kumar**