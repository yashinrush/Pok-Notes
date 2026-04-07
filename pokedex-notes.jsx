import React, { useState, useEffect, useRef } from "react";

const SUBJECTS = [
    { name: "All Subjects", type: "All", icon: "📚" },
    { name: "Mathematics", type: "Psychic", icon: "📐" },
    { name: "Science", type: "Electric", icon: "🔬" },
    { name: "History", type: "Ground", icon: "🏛️" },
    { name: "Literature", type: "Ghost", icon: "📖" },
    { name: "Art", type: "Fairy", icon: "🎨" },
    { name: "Language", type: "Normal", icon: "🗣️" },
    { name: "P.E.", type: "Fighting", icon: "🏃" },
    { name: "Geography", type: "Grass", icon: "🌍" },
    { name: "Comp Sci", type: "Steel", icon: "💻" },
    { name: "Biology", type: "Poison", icon: "🧬" },
    { name: "Physics", type: "Fire", icon: "⚛️" },
    { name: "Other", type: "Water", icon: "🎒" }
];

const TYPE_COLORS = {
    All: { bg: "#777777", text: "#FFF" },
    Fire: { bg: "#F08030", text: "#FFF" },
    Water: { bg: "#6890F0", text: "#FFF" },
    Grass: { bg: "#78C850", text: "#FFF" },
    Electric: { bg: "#F8D030", text: "#333" },
    Psychic: { bg: "#F85888", text: "#FFF" },
    Ice: { bg: "#98D8D8", text: "#333" },
    Dragon: { bg: "#7038F8", text: "#FFF" },
    Dark: { bg: "#705848", text: "#FFF" },
    Normal: { bg: "#A8A878", text: "#333" },
    Fighting: { bg: "#C03028", text: "#FFF" },
    Poison: { bg: "#A040A0", text: "#FFF" },
    Ground: { bg: "#E0C068", text: "#333" },
    Ghost: { bg: "#705898", text: "#FFF" },
    Steel: { bg: "#B8B8D0", text: "#333" },
    Fairy: { bg: "#EE99AC", text: "#333" },
};

const POKEMON_LIMIT = 649;

function getRandomPokemon() {
    return Math.floor(Math.random() * POKEMON_LIMIT) + 1;
}

function useLocalStorage(key, initial) {
    const [val, setVal] = useState(() => {
        try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; }
        catch { return initial; }
    });
    useEffect(() => { try { localStorage.setItem(key, JSON.stringify(val)); } catch { } }, [key, val]);
    return [val, setVal];
}

function AnimatedSprite({ pokemonId }) {
    const [loaded, setLoaded] = useState(false);
    const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${pokemonId}.gif`;
    const fallbackUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

    return (
        <div style={{
            width: 70, height: 70, position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "#E8F0F8", borderRadius: 8,
            border: "3px solid #2A2A2A",
            boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.1)",
            overflow: "hidden"
        }}>
            {!loaded && (
                <div style={{ position: "absolute", color: "#666", fontSize: 10, fontWeight: "bold" }}>
                    WAIT
                </div>
            )}
            <img
                src={url}
                alt="Pokemon"
                onLoad={() => setLoaded(true)}
                onError={(e) => { e.target.onerror = null; e.target.src = fallbackUrl; setLoaded(true); }}
                style={{
                    maxHeight: "130%", maxWidth: "130%",
                    objectFit: "contain",
                    opacity: loaded ? 1 : 0, transition: "opacity 0.2s",
                    imageRendering: "pixelated"
                }}
            />
        </div>
    );
}

function NoteCard({ note, subject, onEdit, onDelete, onView }) {
    const c = TYPE_COLORS[subject.type] || TYPE_COLORS.Normal;

    return (
        <div className="note-card" onClick={() => onView(note)} style={{ cursor: 'pointer' }}>
            <div className="card-header" style={{ borderBottom: `4px solid ${c.bg}` }}>
                <AnimatedSprite pokemonId={note.pokemonId} />
                <div className="card-title-group">
                    <h3 className="card-title">{note.title || "Untitled Data"}</h3>
                    <div className="badge-row">
                        <span className="type-badge" style={{ background: c.bg, color: c.text }}>
                            {subject.name}
                        </span>
                        {note.dueDate && (
                            <span className="date-badge">DUE: {note.dueDate}</span>
                        )}
                    </div>
                </div>
            </div>

            <div className="card-body">
                <p>{note.body || <span style={{opacity: 0.5}}>No data recorded.</span>}</p>
            </div>

            <div className="card-footer">
                <span className="timestamp">ID: #{note.id.slice(-5)}</span>
                <div className="card-actions">
                    <button className="btn-retro edit" onClick={(e) => { e.stopPropagation(); onEdit(note); }}>EDIT</button>
                    <button className="btn-retro delete" onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}>DEL</button>
                </div>
            </div>
        </div>
    );
}

function NoteModal({ note, onSave, onClose }) {
    const [title, setTitle] = useState(note?.title || "");
    const [body, setBody] = useState(note?.body || "");
    const [subjectName, setSubjectName] = useState(note?.subject || "Mathematics");
    const [dueDate, setDueDate] = useState(note?.dueDate || "");
    const titleRef = useRef();

    useEffect(() => { titleRef.current?.focus(); }, []);
    
    function handleSave() {
        if (!title.trim()) return;
        onSave({ title: title.trim(), body, subject: subjectName, dueDate });
    }

    return (
        <div className="modal-overlay">
            <div className="modal-device">
                <div className="modal-top">
                    <div className="modal-indicator"></div>
                    <h2>{note?.id ? "UPDATE DATA" : "NEW ENTRY"}</h2>
                </div>

                <div className="modal-screen">
                    <div className="input-group">
                        <label>MODULE NAME</label>
                        <input
                            ref={titleRef}
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="E.g. Integration by Parts..."
                        />
                    </div>

                    <div className="grid-2col">
                        <div className="input-group">
                            <label>CLASSIFICATION</label>
                            <select value={subjectName} onChange={e => setSubjectName(e.target.value)}>
                                {SUBJECTS.filter(s => s.name !== "All Subjects").map(s => (
                                    <option key={s.name} value={s.name}>{s.name} ({s.type})</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group">
                            <label>TARGET DATE</label>
                            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                        </div>
                    </div>

                    <div className="input-group flex-1">
                        <label>LOG NOTES</label>
                        <textarea
                            value={body}
                            onChange={e => setBody(e.target.value)}
                            placeholder="Input details here..."
                        />
                    </div>
                </div>

                <div className="modal-bottom-controls">
                    <button className="btn-retro cancel" onClick={onClose}>CANCEL</button>
                    <button 
                        className="btn-retro submit" 
                        onClick={handleSave} 
                        disabled={!title.trim()}
                    >
                        SAVE
                    </button>
                </div>
            </div>
        </div>
    );
}

function NoteViewModal({ note, onClose }) {
    const subject = SUBJECTS.find(s => s.name === note.subject) || SUBJECTS[12];
    const c = TYPE_COLORS[subject.type] || TYPE_COLORS.Normal;
    return (
        <div className="modal-overlay" onClick={onClose} style={{ cursor: 'pointer' }}>
            <div className="modal-device" onClick={e => e.stopPropagation()} style={{ cursor: 'default' }}>
                <div className="modal-top">
                    <div className="modal-indicator"></div>
                    <h2>DATA LOG: {note.title}</h2>
                </div>
                <div className="modal-screen">
                    <div className="card-header" style={{ borderBottom: `4px solid ${c.bg}`, marginBottom: 20 }}>
                        <AnimatedSprite pokemonId={note.pokemonId} />
                        <div className="card-title-group">
                            <h3 className="card-title" style={{ fontSize: 24 }}>{note.title}</h3>
                            <div className="badge-row">
                                <span className="type-badge" style={{ background: c.bg, color: c.text, fontSize: 16 }}>
                                    {subject.name}
                                </span>
                                {note.dueDate && (
                                    <span className="date-badge" style={{ fontSize: 16 }}>DUE: {note.dueDate}</span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="card-body" style={{ fontSize: 28, minHeight: 250, padding: 0 }}>
                        <p>{note.body || <span style={{opacity: 0.5}}>No data recorded.</span>}</p>
                    </div>
                </div>
                <div className="modal-bottom-controls">
                    <button className="btn-retro submit" style={{marginLeft: 'auto'}} onClick={onClose}>CLOSE SCREEN</button>
                </div>
            </div>
        </div>
    );
}

export default function PokedexNotes() {
    const [notes, setNotes] = useLocalStorage("pokedex-retro-notes-v3", []);
    const [search, setSearch] = useState("");
    const [filterSubject, setFilterSubject] = useState("All Subjects");
    const [modal, setModal] = useState(null); // null | { note?: NoteObj }
    const [viewNote, setViewNote] = useState(null);

    function openCreate() { setModal({ note: null }); }
    function openEdit(note) { setModal({ note }); }
    function closeModal() { setModal(null); }
    function openView(note) { setViewNote(note); }
    function closeView() { setViewNote(null); }

    function handleSave({ title, body, subject, dueDate }) {
        if (modal?.note?.id) {
            setNotes(prev => prev.map(n => n.id === modal.note.id
                ? { ...n, title, body, subject, dueDate, updatedAt: Date.now() }
                : n
            ));
        } else {
            setNotes(prev => [{
                id: Date.now().toString(),
                title, body, subject, dueDate,
                pokemonId: getRandomPokemon(),
                createdAt: Date.now(),
                updatedAt: Date.now(),
            }, ...prev]);
        }
        setModal(null);
    }

    function handleDelete(id) {
        if(window.confirm("Erase data from memory?")) {
            setNotes(prev => prev.filter(n => n.id !== id));
        }
    }

    const filteredNotes = notes.filter(n => {
        const matchSearch =
            n.title.toLowerCase().includes(search.toLowerCase()) ||
            n.body?.toLowerCase().includes(search.toLowerCase());
        const matchSubject = filterSubject === "All Subjects" || n.subject === filterSubject;
        return matchSearch && matchSubject;
    });

    return (
        <div className="pokedex-body">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=VT323&family=Orbitron:wght@700&display=swap');
                
                :root {
                    --dex-red: #DC0A2D;
                    --dex-dark-red: #8B0018;
                    --dex-border: #2A2A2A;
                    --screen-bg: #9EE0D2;
                    --screen-border: #DEDEDE;
                    --text-main: #333333;
                }

                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { 
                    background-color: #A0B0C0;
                    display: flex;
                    justify-content: center;
                    min-height: 100vh;
                    font-family: 'Share Tech Mono', monospace;
                }

                /* Hardware Casing */
                .pokedex-body {
                    width: 100%;
                    max-width: 1200px;
                    background: var(--dex-red);
                    min-height: 100vh;
                    box-shadow: inset 0 0 40px rgba(0,0,0,0.3), inset -10px -10px 20px rgba(0,0,0,0.2), 0 10px 30px rgba(0,0,0,0.5);
                    position: relative;
                    border-left: 8px solid var(--dex-dark-red);
                    border-right: 8px solid #FF5050;
                }

                /* Top Hinge & Lens */
                .top-module {
                    background: var(--dex-red);
                    border-bottom: 6px solid var(--dex-border);
                    padding: 20px;
                    display: flex;
                    align-items: center;
                    position: relative;
                    z-index: 10;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                }
                .sensor-array {
                    display: flex;
                    align-items: flex-start;
                    flex: 1;
                }
                .big-lens-bezel {
                    width: 80px; height: 80px;
                    background: #FFF;
                    border-radius: 50%;
                    border: 4px solid var(--dex-border);
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: inset 2px 2px 5px rgba(0,0,0,0.4), 2px 2px 5px rgba(0,0,0,0.4);
                }
                .big-lens {
                    width: 60px; height: 60px;
                    border-radius: 50%;
                    background: radial-gradient(circle at 30% 30%, #A0FFFF 10%, #29A8FF 40%, #002D8B 90%);
                    box-shadow: inset -2px -2px 10px rgba(0,0,0,0.6), 0 0 10px #29A8FF;
                    position: relative;
                }
                .big-lens::after {
                    content: ''; position: absolute;
                    top: 15%; left: 15%; width: 20px; height: 20px;
                    background: rgba(255,255,255,0.8);
                    border-radius: 50%;
                    filter: blur(2px);
                }
                .mini-leds {
                    display: flex; gap: 12px; margin-left: 20px; margin-top: 10px;
                }
                .led {
                    width: 18px; height: 18px; border-radius: 50%;
                    border: 3px solid var(--dex-border);
                    box-shadow: inset -2px -2px 4px rgba(0,0,0,0.5), 2px 2px 3px rgba(0,0,0,0.2);
                }
                .led.red { background: radial-gradient(circle at 30% 30%, #FF8888, #CC0000 70%); }
                .led.yellow { background: radial-gradient(circle at 30% 30%, #FFFF88, #DDDD00 70%); }
                .led.green { background: radial-gradient(circle at 30% 30%, #88FF88, #009900 70%); }

                .title-badge {
                    font-family: 'Orbitron', sans-serif;
                    background: var(--dex-border);
                    color: #FFCC00;
                    padding: 8px 24px;
                    border-radius: 20px;
                    font-size: 24px;
                    letter-spacing: 4px;
                    border: 2px solid #555;
                    box-shadow: inset 0 2px 4px rgba(0,0,0,0.5);
                }

                /* Open Interface Layout */
                .interface-grid {
                    display: grid;
                    grid-template-columns: 320px 1fr;
                    gap: 30px;
                    padding: 30px;
                }

                /* Control Panel (Sidebar) */
                .control-panel {
                    background: var(--dex-red);
                    padding: 20px;
                    border-radius: 12px;
                    border: 4px solid var(--dex-dark-red);
                    box-shadow: inset 2px 2px 10px rgba(255,255,255,0.2), inset -4px -4px 10px rgba(0,0,0,0.3);
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                /* The Screen Bezel */
                .screen-bezel {
                    background: var(--screen-border);
                    border-radius: 16px 16px 16px 60px;
                    border: 4px solid var(--dex-border);
                    padding: 30px;
                    box-shadow: inset -3px -3px 8px rgba(0,0,0,0.2), inset 3px 3px 8px #FFF, 5px 5px 15px rgba(0,0,0,0.3);
                    display: flex;
                    flex-direction: column;
                }
                
                .screen-header {
                    display: flex; justify-content: flex-end; gap: 10px; margin-bottom: 10px;
                }
                .speaker-hole {
                    width: 50px; height: 6px; 
                    background: #222; border-radius: 4px;
                }

                .main-screen {
                    background: var(--screen-bg);
                    border: 6px solid var(--dex-border);
                    border-radius: 8px;
                    flex: 1;
                    box-shadow: inset 0 0 20px rgba(0,0,0,0.3);
                    padding: 20px;
                    overflow-y: auto;
                    height: calc(100vh - 280px);
                    position: relative;
                }
                /* Screen Scanlines Effect */
                .main-screen::before {
                    content: " ";
                    display: block; position: absolute; top: 0; left: 0; bottom: 0; right: 0;
                    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.05) 50%);
                    background-size: 100% 4px;
                    z-index: 10; pointer-events: none;
                }

                /* Interactive Controls */
                .d-pad-group {
                    display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
                    background: #222; padding: 12px; border-radius: 12px;
                    box-shadow: inset 0 2px 4px rgba(0,0,0,0.8), 2px 2px 5px rgba(255,255,255,0.2);
                }
                .btn-subject {
                    background: #444;
                    color: #FFF;
                    border: 2px solid #111;
                    font-family: inherit;
                    font-size: 13px;
                    padding: 8px;
                    border-radius: 4px;
                    cursor: pointer;
                    text-align: left;
                    box-shadow: inset 2px 2px 4px rgba(255,255,255,0.1), 0 2px 0px #000;
                    transition: transform 0.1s, background 0.1s;
                }
                .btn-subject:active { transform: translateY(2px); box-shadow: none; }
                .btn-subject.active { background: #E60000; border-color: #000; color: #FFF; box-shadow: inset 0 0 10px rgba(0,0,0,0.5); }
                
                .action-button-large {
                    width: 80px; height: 80px;
                    background: radial-gradient(circle at 30% 30%, #555, #111);
                    border: 4px solid var(--dex-border);
                    border-radius: 50%;
                    box-shadow: inset -2px -2px 5px rgba(0,0,0,0.5), 2px 2px 5px rgba(0,0,0,0.3);
                    cursor: pointer;
                    align-self: center;
                    display: flex; align-items: center; justify-content: center;
                    margin-top: 20px;
                    transition: all 0.1s;
                }
                .action-button-large:active { box-shadow: inset 0 0 15px rgba(0,0,0,0.8); }
                .action-button-large::after {
                    content: "NEW LOG";
                    font-family: 'Share Tech Mono'; color: #FFF; font-size: 14px;
                    position: absolute; bottom: -30px; letter-spacing: 1px; width: 100px; text-align: center;
                    text-shadow: 1px 1px 0 #000;
                }

                .search-panel {
                    background: var(--screen-bg);
                    padding: 10px;
                    border: 4px solid var(--dex-border);
                    border-radius: 6px;
                    box-shadow: inset 0 0 10px rgba(0,0,0,0.2);
                    margin-bottom: 15px;
                }
                .search-panel input {
                    width: 100%;
                    background: transparent;
                    border: none; outline: none;
                    font-family: 'Share Tech Mono', monospace; font-size: 18px;
                    color: #111;
                }

                /* Notes Specific Styles */
                .note-card {
                    background: #FFF;
                    border: 4px solid var(--dex-border);
                    border-radius: 8px;
                    margin-bottom: 20px;
                    box-shadow: 4px 4px 0 rgba(0,0,0,0.15);
                    position: relative; z-index: 11;
                    transition: transform 0.1s, box-shadow 0.1s;
                }
                .note-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 6px 6px 0 rgba(0,0,0,0.2);
                }
                .card-header {
                    padding: 12px; display: flex; gap: 15px;
                    background: #F0F0F0;
                }
                .card-title {
                    font-family: inherit; font-size: 20px; margin-bottom: 6px; text-transform: uppercase;
                }
                .badge-row { display: flex; gap: 8px; font-size: 12px; }
                .type-badge { padding: 4px 8px; border-radius: 4px; border: 2px solid var(--dex-border); font-weight: bold; }
                .date-badge { padding: 4px 8px; background: #222; color: #00FF00; border: 2px solid #000; }
                .card-body { padding: 16px; font-family: 'VT323', monospace; font-size: 20px; line-height: 1.4; color: #222; }
                .card-footer {
                    padding: 10px 16px; border-top: 2px dashed #CCC; display: flex; justify-content: space-between; align-items: center;
                }
                .timestamp { font-weight: bold; color: #666; }
                
                .btn-retro {
                    padding: 6px 16px; border: 3px solid var(--dex-border); border-radius: 4px;
                    font-family: inherit; font-size: 14px; font-weight: bold; cursor: pointer;
                    box-shadow: inset -2px -2px 0 rgba(0,0,0,0.2);
                }
                .btn-retro:active { transform: translateY(2px); box-shadow: none; }
                .btn-retro.edit { background: #FFCC00; color: #000; }
                .btn-retro.delete { background: #FF5555; color: #000; }
                .btn-retro.submit { background: #9EE0D2; color: #000; margin-left: auto; font-size: 18px; padding: 10px 30px; }
                .btn-retro.cancel { background: #BBB; }

                /* Empty state */
                .dex-empty {
                    text-align: center; margin-top: 50px; font-family: inherit; 
                    opacity: 0.6; padding: 20px; border: 4px dashed #628C83;
                }
                .dex-empty span { display: block; font-size: 60px; margin-bottom: 10px; }

                /* Modal Hardware */
                .modal-overlay {
                    position: absolute; inset: 0; z-index: 100;
                    background: rgba(0,0,0,0.7); backdrop-filter: blur(2px);
                    display: flex; align-items: center; justify-content: center;
                }
                .modal-device {
                    background: var(--dex-red);
                    width: 700px;
                    border: 6px solid var(--dex-border);
                    border-radius: 16px;
                    box-shadow: inset 4px 4px 10px rgba(255,255,255,0.2), inset -4px -4px 10px rgba(0,0,0,0.3), 0 20px 50px rgba(0,0,0,0.8);
                }
                .modal-top {
                    padding: 16px 20px; display: flex; align-items: center; gap: 16px;
                    border-bottom: 6px solid var(--dex-border);
                    background: #B3001E; border-radius: 12px 12px 0 0;
                }
                .modal-indicator {
                    width: 20px; height: 20px; background: #00FF00; border-radius: 50%; border: 3px solid #000;
                    box-shadow: 0 0 10px #00FF00; animation: blink 1s infinite alternate;
                }
                .modal-top h2 { font-family: 'Orbitron', sans-serif; color: #FFF; flex: 1; letter-spacing: 2px;}
                
                .modal-screen {
                    background: var(--screen-bg);
                    margin: 20px; border: 6px solid var(--dex-border);
                    border-radius: 8px; padding: 20px;
                    box-shadow: inset 0 0 15px rgba(0,0,0,0.4);
                    position: relative;
                }
                .input-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 15px; z-index: 10; position: relative;}
                .input-group label { font-weight: bold; font-size: 14px; color: #111; }
                .input-group input, .input-group select, .input-group textarea {
                    font-family: inherit; font-size: 18px; padding: 10px;
                    background: rgba(255,255,255,0.7); border: 3px solid var(--dex-border);
                    outline: none; text-transform: uppercase;
                }
                .input-group input:focus, .input-group select:focus, .input-group textarea:focus {
                    background: #FFF; border-color: #000;
                }
                .grid-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
                .flex-1 textarea { height: 150px; resize: none; background: #EEF8F6; font-family: 'VT323'; font-size: 24px; text-transform: none; }
                .modal-bottom-controls { padding: 0 20px 20px; display: flex; gap: 15px; }

                @keyframes blink { from { background: #007700; box-shadow: 0 0 0; } to { background: #00FF00; box-shadow: 0 0 10px #00FF00; } }
                @keyframes pulseLens { from { filter: brightness(1); } to { filter: brightness(1.3); } }

                /* Responsiveness */
                @media (max-width: 900px) {
                    .interface-grid { grid-template-columns: 1fr; }
                    .control-panel { order: 2; display: grid; grid-template-columns: 1fr 80px; align-items: center; }
                    .screen-bezel { order: 1; padding: 15px; }
                    .main-screen { height: 50vh; }
                    .action-button-large { margin: 0; }
                    .modal-device { width: 95%; }
                }
            `}</style>

            <div className="top-module">
                <div className="sensor-array">
                    <div className="big-lens-bezel">
                        <div className="big-lens" />
                    </div>
                    <div className="mini-leds">
                        <div className="led red" />
                        <div className="led yellow" />
                        <div className="led green" />
                    </div>
                </div>
                <div className="title-badge">STUDY DEX</div>
            </div>

            <div className="interface-grid">
                {/* Control Panel / Left Door equivalent */}
                <div className="control-panel">
                    <div style={{color: "#FFF", fontWeight: "bold", fontSize: 18, borderBottom: "2px solid #FFF", paddingBottom: 5, marginBottom: 10}}>SYSTEM FILTERS</div>
                    
                    <div className="d-pad-group">
                        {SUBJECTS.map(s => (
                            <button
                                key={s.name}
                                className={`btn-subject ${filterSubject === s.name ? "active" : ""}`}
                                onClick={() => setFilterSubject(s.name)}
                            >
                                {s.icon} {s.name.substring(0,8)}...
                            </button>
                        ))}
                    </div>

                    <div style={{flex: 1}}></div>

                    <div style={{display: "flex", justifyContent: "center", position: "relative"}}>
                        <button className="action-button-large" onClick={openCreate}></button>
                    </div>
                </div>

                {/* Main Screen / Right Bezel equivalent */}
                <div className="screen-bezel">
                    <div className="screen-header">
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
                                <p>Pokédex memory is empty for this query.</p>
                            </div>
                        ) : (
                            filteredNotes.map(note => {
                                const sub = SUBJECTS.find(s => s.name === note.subject) || SUBJECTS[12];
                                return (
                                    <NoteCard
                                        key={note.id}
                                        note={note}
                                        subject={sub}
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

            {modal !== null && (
                <NoteModal note={modal.note} onSave={handleSave} onClose={closeModal} />
            )}
            
            {viewNote !== null && (
                <NoteViewModal note={viewNote} onClose={closeView} />
            )}
        </div>
    );
}
