import React, { useState, useEffect } from "react";
import { playSound, startBackgroundMusic, stopBackgroundMusic } from "./src/utils/soundEngine";
import NoteCard from "./src/components/NoteCard";
import NoteModal from "./src/components/NoteModal";
import NoteViewModal from "./src/components/NoteViewModal";
import TrainerCard from "./src/components/TrainerCard";

const TYPES = [
    { name: "All Types", type: "All", icon: "🔴" },
    { name: "Fire", type: "Fire", icon: "🔥" },
    { name: "Water", type: "Water", icon: "💧" },
    { name: "Grass", type: "Grass", icon: "🍃" },
    { name: "Electric", type: "Electric", icon: "⚡" },
    { name: "Psychic", type: "Psychic", icon: "🔮" },
    { name: "Ice", type: "Ice", icon: "❄️" },
    { name: "Dragon", type: "Dragon", icon: "🐉" },
    { name: "Dark", type: "Dark", icon: "🌙" },
    { name: "Normal", type: "Normal", icon: "⭐" },
    { name: "Fighting", type: "Fighting", icon: "🥊" },
    { name: "Poison", type: "Poison", icon: "☠️" },
    { name: "Ground", type: "Ground", icon: "⛰️" },
    { name: "Ghost", type: "Ghost", icon: "👻" },
    { name: "Steel", type: "Steel", icon: "⚙️" },
    { name: "Fairy", type: "Fairy", icon: "✨" },
];

const SKINS = {
    "Classic Red": { bg: "#DC0A2D", darkBg: "#8B0018", lightBg: "#FF5050" },
    "Mystic Blue": { bg: "#29A8FF", darkBg: "#005FA3", lightBg: "#60C3FF" },
    "Instinct Yellow": { bg: "#F8D030", darkBg: "#A38000", lightBg: "#FFE660" },
    "Shiny Silver": { bg: "#C0C0C0", darkBg: "#707070", lightBg: "#E0E0E0" }
};

const DEFAULT_STARTER_NOTES = [
    {
        id: "starter-bulbasaur",
        title: "BULBASAUR STUDY LOG",
        body: "Bulbasaur is a dual Grass/Poison type Pokémon. It has a plant bulb on its back that grows as it absorbs nutrients.",
        type: "Grass",
        dueDate: "2026-06-15",
        pokemonId: 1,
        tasks: [
            { id: "b1", text: "Read Grass Ecosystem Overview", completed: false },
            { id: "b2", text: "Summarize Photosynthesis Mechanics", completed: false }
        ],
        createdAt: 1781263800000,
        updatedAt: 1781263800000
    },
    {
        id: "starter-charmander",
        title: "CHARMANDER SAFETY LOG",
        body: "Charmander is a Fire-type Pokémon. The flame on its tail indicates its health and emotions; it burns brighter when it is happy.",
        type: "Fire",
        dueDate: "2026-06-16",
        pokemonId: 4,
        tasks: [
            { id: "c1", text: "Review Fire Hazards & Safety Checklist", completed: false },
            { id: "c2", text: "Complete Thermotech Lab Assignment", completed: false }
        ],
        createdAt: 1781263810000,
        updatedAt: 1781263810000
    },
    {
        id: "starter-squirtle",
        title: "SQUIRTLE WATER LABS",
        body: "Squirtle is a Water-type Pokémon. Its shell provides excellent defense, and it spits foam or water at high pressure.",
        type: "Water",
        dueDate: "2026-06-17",
        pokemonId: 7,
        tasks: [
            { id: "s1", text: "Audit Water Cycle Filtration Steps", completed: false },
            { id: "s2", text: "Complete Aquaponics System Design", completed: false }
        ],
        createdAt: 1781263820000,
        updatedAt: 1781263820000
    }
];

function useLocalStorage(key, initial) {
    const [val, setVal] = useState(() => {
        try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; }
        catch { return initial; }
    });
    useEffect(() => { try { localStorage.setItem(key, JSON.stringify(val)); } catch { } }, [key, val]);
    return [val, setVal];
}

export default function PokedexNotes() {
    const [notes, setNotes] = useLocalStorage("pokedex-retro-notes-v5", DEFAULT_STARTER_NOTES);
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All Types");
    const [modal, setModal] = useState(null);
    const [viewNote, setViewNote] = useState(null);
    const [skin, setSkin] = useLocalStorage("pokedex-skin", "Classic Red");
    const [ledState, setLedState] = useState("normal");
    const [pokemonList, setPokemonList] = useState([]);
    const [isMusicOn, setIsMusicOn] = useState(false);
    const [systemTime, setSystemTime] = useState("");

    // Dynamic system clock
    useEffect(() => {
        const updateClock = () => {
            const date = new Date();
            setSystemTime(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }));
        };
        updateClock();
        const timer = setInterval(updateClock, 30000);
        return () => clearInterval(timer);
    }, []);

    // Fetch original 151 Pokemon list from PokeAPI
    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
            .then(res => res.json())
            .then(data => {
                const list = data.results.map((p, idx) => ({
                    id: idx + 1,
                    name: p.name.charAt(0).toUpperCase() + p.name.slice(1)
                }));
                setPokemonList(list);
            })
            .catch(() => {
                const fallback = [
                    { id: 1, name: "Bulbasaur" },
                    { id: 4, name: "Charmander" },
                    { id: 7, name: "Squirtle" },
                    { id: 25, name: "Pikachu" },
                    { id: 39, name: "Jigglypuff" },
                    { id: 133, name: "Eevee" },
                    { id: 143, name: "Snorlax" },
                    { id: 150, name: "Mewtwo" }
                ];
                setPokemonList(fallback);
            });
    }, []);

    // Handle background music play state
    useEffect(() => {
        if (isMusicOn) {
            startBackgroundMusic();
        } else {
            stopBackgroundMusic();
        }
        return () => {
            stopBackgroundMusic();
        };
    }, [isMusicOn]);

    function openCreate() { playSound("popup"); setModal({ note: null }); }
    function openEdit(note) { playSound("popup"); setModal({ note }); }
    function closeModal() { playSound("click"); setModal(null); }
    function openView(note) { playSound("popup"); setViewNote(note); }
    function closeView() { playSound("click"); setViewNote(null); }

    function handleSave({ title, body, type, dueDate, pokemonId, tasks }) {
        playSound("save");
        setLedState("saving");
        setTimeout(() => setLedState("normal"), 1500);

        if (modal?.note?.id) {
            setNotes(prev => prev.map(n => n.id === modal.note.id
                ? { ...n, title, body, type, dueDate, pokemonId, tasks, updatedAt: Date.now() }
                : n
            ));
        } else {
            setNotes(prev => [{
                id: Date.now().toString(),
                title, body, type, dueDate,
                pokemonId,
                tasks,
                createdAt: Date.now(),
                updatedAt: Date.now(),
            }, ...prev]);
        }
        setModal(null);
    }

    function handleDelete(id) {
        playSound("delete");
        setLedState("deleting");
        setTimeout(() => setLedState("normal"), 1000);
        setNotes(prev => prev.filter(n => n.id !== id));
        if (viewNote?.id === id) {
            setViewNote(null);
        }
    }

    function toggleTask(noteId, taskId) {
        setNotes(prev => prev.map(n => {
            if (n.id !== noteId) return n;

            const updatedTasks = n.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
            const wasCompleted = n.tasks.every(t => t.completed);
            const isCompleted = updatedTasks.every(t => t.completed);

            if (!wasCompleted && isCompleted && updatedTasks.length > 0) {
                // Completed the battle capture!
                playSound("level-up");
                setLedState("saving");
                setTimeout(() => setLedState("normal"), 1500);
            }

            return {
                ...n,
                tasks: updatedTasks,
                updatedAt: Date.now()
            };
        }));
    }

    function exportData() {
        playSound("click");
        const dataStr = JSON.stringify(notes, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `pokedex-notes-backup-${new Date().toISOString().slice(0, 10)}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    function importData(e) {
        const fileReader = new FileReader();
        if (e.target.files && e.target.files[0]) {
            fileReader.readAsText(e.target.files[0], "UTF-8");
            fileReader.onload = event => {
                try {
                    const parsed = JSON.parse(event.target.result);
                    if (Array.isArray(parsed)) {
                        setNotes(parsed);
                        playSound("save");
                        alert("SYSTEM DATA RESTORED SUCCESSFULLY!");
                    } else {
                        alert("INVALID SYSTEM FILE STRUCTURE.");
                    }
                } catch (err) {
                    alert("ERROR DECODING SYSTEM FILE.");
                }
            };
        }
    }

    // Dynamic state calculations
    const capturedIds = Array.from(new Set(
        notes.filter(n => n.tasks && n.tasks.length > 0 && n.tasks.every(t => t.completed))
             .map(n => n.pokemonId)
    ));

    // Experience calculations to get Trainer level
    let totalTasksCompleted = 0;
    notes.forEach(note => {
        if (note.tasks) {
            totalTasksCompleted += note.tasks.filter(t => t.completed).length;
        }
    });
    const totalExp = (totalTasksCompleted * 15) + (capturedIds.length * 50);
    const trainerLevel = Math.floor(totalExp / 100) + 1;

    const filteredNotes = notes.filter(n => {
        const matchSearch =
            n.title.toLowerCase().includes(search.toLowerCase()) ||
            n.body?.toLowerCase().includes(search.toLowerCase());
        const matchType = filterType === "All Types" || n.type === filterType;
        return matchSearch && matchType;
    });

    const activeSkinColor = SKINS[skin] || SKINS["Classic Red"];
    const skinStyles = {
        "--dex-red": activeSkinColor.bg,
        "--dex-dark-red": activeSkinColor.darkBg,
        "--dex-light-red": activeSkinColor.lightBg,
    };

    return (
        <div className="pokedex-body" style={skinStyles}>
            
            {/* Top Bezel Module */}
            <div className="top-module">
                <div className="sensor-array">
                    <div className="big-lens-bezel">
                        <div className="big-lens" />
                    </div>
                    <div className="mini-leds">
                        <div className={`led red ${ledState === "deleting" ? "flashing-red" : ""}`} />
                        <div className={`led yellow ${ledState === "normal" ? "breathing-yellow" : ""}`} />
                        <div className={`led green ${ledState === "saving" ? "strobe-green" : ""}`} />
                    </div>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {/* BGM Toggle Switch */}
                    <button
                        onClick={() => { playSound("click"); setIsMusicOn(prev => !prev); }}
                        style={{
                            background: isMusicOn ? "#00FF66" : "#444",
                            color: isMusicOn ? "#000" : "#FFF",
                            border: "3px solid #000",
                            borderRadius: "4px",
                            fontFamily: "inherit",
                            padding: "6px 10px",
                            fontSize: "12px",
                            cursor: "pointer",
                            fontWeight: "bold",
                            boxShadow: isMusicOn ? "0 0 10px #00FF66" : "inset -1px -1px 3px rgba(0,0,0,0.5)",
                            display: "flex",
                            alignItems: "center",
                            gap: 4
                        }}
                    >
                        {isMusicOn ? "📻 MUSIC ON" : "📻 MUSIC OFF"}
                    </button>

                    {/* Skin Selector */}
                    <select 
                        value={skin} 
                        onChange={e => { setSkin(e.target.value); playSound("click"); }}
                        style={{
                            background: "var(--dex-border)",
                            color: "#FFF",
                            border: "2px solid #555",
                            borderRadius: "4px",
                            fontFamily: "inherit",
                            padding: "6px 10px",
                            fontSize: "12px",
                            cursor: "pointer",
                            fontWeight: "bold",
                            outline: "none"
                        }}
                    >
                        {Object.keys(SKINS).map(s => (
                            <option key={s} value={s}>{s.toUpperCase()}</option>
                        ))}
                    </select>
                    <div className="title-badge">STUDY DEX</div>
                </div>
            </div>

            <div className="interface-grid">
                {/* Left Drawer Control Panel */}
                <div className="control-panel">
                    
                    {/* Trainer Profile Card */}
                    <TrainerCard notes={notes} capturedIds={capturedIds} />

                    <div style={{color: "#FFF", fontWeight: "bold", fontSize: 13, borderBottom: "2px solid #FFF", paddingBottom: 4, marginTop: 8}}>TYPE FILTERS</div>
                    <div className="d-pad-group">
                        {TYPES.map(t => (
                            <button
                                key={t.name}
                                className={`btn-subject ${filterType === t.name ? "active" : ""}`}
                                onClick={() => { playSound("click"); setFilterType(t.name); }}
                            >
                                {t.icon} {t.name}
                            </button>
                        ))}
                    </div>

                    <div style={{flex: 1}}></div>

                    {/* Backup and RESTORE utilities */}
                    <div className="system-utilities">
                        <div style={{color: "#FFF", fontWeight: "bold", fontSize: 11, borderBottom: "1px solid #FFF", paddingBottom: 4, marginBottom: 8}}>SYSTEM DATA BACKUP</div>
                        <div style={{ display: "flex", gap: 8 }}>
                            <button className="btn-retro util" onClick={exportData} style={{ background: "#333", color: "#FFF", fontSize: 10, padding: "6px", flex: 1, border: "2px solid #000" }}>EXPORT</button>
                            <label className="btn-retro util" style={{ background: "#333", color: "#FFF", fontSize: 10, padding: "6px", flex: 1, textAlign: "center", cursor: "pointer", display: "inline-block", border: "2px solid #000" }}>
                                IMPORT
                                <input type="file" onChange={importData} style={{ display: "none" }} accept=".json" />
                            </label>
                        </div>
                    </div>

                    {/* Trigger button for new entries */}
                    <div style={{display: "flex", justifyContent: "center", position: "relative"}}>
                        <button className="action-button-large" onClick={openCreate}></button>
                    </div>
                </div>

                {/* physical casing hinge */}
                <div className="pokedex-hinge" />

                {/* Right Bezel Main Screen */}
                <div className="screen-bezel">
                    <div className="screen-header">
                        <div style={{ display: "flex", gap: 6, marginRight: "auto", fontSize: 10, fontWeight: "bold", color: "#555", fontFamily: "Share Tech Mono" }}>
                            <span>📶 SYS-LINK OK</span>
                            <span>🕒 {systemTime}</span>
                        </div>
                        <div className="speaker-hole"></div>
                        <div className="speaker-hole"></div>
                    </div>
                    
                    <div className="search-panel">
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="QUERY SYSTEM DATA..."
                        />
                    </div>

                    <div className="main-screen">
                        {filteredNotes.length === 0 ? (
                            <div className="dex-empty">
                                <span>⚠️</span>
                                <h2>NO DATA ENTRIES</h2>
                                <p>Memory is empty for this query.</p>
                            </div>
                        ) : (
                            filteredNotes.map(note => {
                                const typeObj = TYPES.find(t => t.name === note.type) || TYPES[9];
                                return (
                                    <NoteCard
                                        key={note.id}
                                        note={note}
                                        type={typeObj}
                                        onEdit={openEdit}
                                        onDelete={handleDelete}
                                        onView={openView}
                                    />
                                )
                            })
                        )}
                    </div>
                </div>
            </div>

            {/* Note edit/create modal */}
            {modal !== null && (
                <NoteModal 
                    note={modal.note} 
                    onSave={handleSave} 
                    onClose={closeModal} 
                    pokemonList={pokemonList}
                />
            )}
            
            {/* Note viewing & battle arena modal */}
            {viewNote !== null && (
                <NoteViewModal 
                    note={notes.find(n => n.id === viewNote.id) || viewNote} 
                    trainerLevel={trainerLevel}
                    onClose={closeView} 
                    onToggleTask={toggleTask}
                />
            )}
        </div>
    );
}
