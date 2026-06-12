# 🎮 PokéNotes — The Ultimate StudyDex OS

Welcome to **PokéNotes (StudyDex)**, a premium chiptune-powered study organizer and task manager packaged inside a high-fidelity 3D simulation of the classic retro physical PokéDex console. 

Convert your homework, assignments, and notes into wild Pokémon encounters, train your main companion, and unlock physical Gym Badges by checking off your task lists!

---

Live https://poke-notes-rouge.vercel.app/

## 📸 Visual Demonstration

The PokéNotes OS is modeled as a physical pocket console:
* **Tactile 3D Polycarbonate Case**: Realistic outer bevels, drop shadows, and radial metallic hinges.
* **Camera Sensor Bezel**: A beveled silver camera sensor eye with a bright pulsing cyan lens glow.
* **CRT Phosphor Screen**: Green-tinted LCD main viewport complete with scanlines, radial vignette curvature, and subtle monitor flicker.

---

## ⚡ Main Core Features

### 🕹️ 1. RPG-Style Battle Quests
* Assign task lists to each study log. Each task acts as a cryptographic block holding a wild Pokémon.
* Open the **Battle Encounter** screen to take down the wild Pokémon by completing tasks.
* Checking a task acts as a **Study Strike**, dealing damage and lowering the wild Pokémon's HP.
* Solving the final task initiates a realistic **3-shake capture sequence**, archiving the companion into your database!

### 🏆 2. Gym Badge License & XP tracking
* Monitor stats on the custom-printed **Trainer License Ticket**, containing a security authentication barcode and badge cabinet.
* **Gym Badges Cabinet**: Complete subject notes to unlock badges:
  * 🪨 **Boulder Badge**: Complete Rock, Ground, or Steel logs.
  * 💧 **Cascade Badge**: Complete Water or Ice logs.
  * 🔥 **Volcano Badge**: Complete Fire or Dragon logs.
  * ⚡ **Thunder Badge**: Complete Electric logs.
  * 🌈 **Rainbow Badge**: Complete Grass or Fairy logs.
  * 🔮 **Marsh Badge**: Complete Psychic logs.
  * 👻 **Soul Badge**: Complete Ghost, Poison, or Dark logs.
  * 👑 **Earth Badge**: Complete Normal or Fighting logs.
* Unlocking badges and finishing tasks awards Experience Points, leveling up your main companion!

### 📻 3. Pokédex Chiptune & Littleroot BGM
* Fully integrated sound effects utilizing the browser's Web Audio API.
* **Tactile Sounds**: Retro chiptune sound feedback on clicks, saves, deletion, hits, and leveling up.
* **Littleroot background music**: Flip the mechanical toggle switch at the top right to play the classic Pokémon route theme `Littleroot.mp3` on loop.

### 📊 4. Diagnostic Stats Radar Chart
* Input any of the original 151 Pokémon. The StudyDex queries the official **PokéAPI** to retrieve its base stats.
* Renders a custom-drawn **SVG Radar Chart** plotting Attack, Defense, Speed, HP, and Special statistics dynamically in the diagnostics tab.

### 🎨 5. Multi-Trim Chassis Skins
Change the physical shell color dynamically to match your personal trainer style:
* 🔴 **Classic Red**
* 🔵 **Mystic Blue**
* 🟡 **Instinct Yellow**
* ⚪ **Shiny Silver**

---

## ⚙️ How to Run Locally

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed.

### 2. Installation
Clone your repository and install dependencies:
```bash
git clone https://github.com/yashinrush/Pok-Notes.git
cd Pok-Notes
npm install
```

### 3. Running Dev Server
Run the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to **`http://localhost:5173/`**.

---

## 🛠️ Technology Stack
* **Core Framework**: React (Vite environment)
* **Styling & Themeing**: Vanilla CSS (High-fidelity gradient layers & keyframe animations)
* **Audio Synthesis**: HTML5 Audio API & Web Audio API
* **External Integration**: PokéAPI (V2)
