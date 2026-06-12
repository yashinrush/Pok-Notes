import React, { useState, useEffect, useRef } from "react";
import AnimatedSprite from "./AnimatedSprite";
import { playSound } from "../utils/soundEngine";

const TYPES = [
    { name: "Fire", icon: "🔥" },
    { name: "Water", icon: "💧" },
    { name: "Grass", icon: "🍃" },
    { name: "Electric", icon: "⚡" },
    { name: "Psychic", icon: "🔮" },
    { name: "Ice", icon: "❄️" },
    { name: "Dragon", icon: "🐉" },
    { name: "Dark", icon: "🌙" },
    { name: "Normal", icon: "⭐" },
    { name: "Fighting", icon: "🥊" },
    { name: "Poison", icon: "☠️" },
    { name: "Ground", icon: "⛰️" },
    { name: "Ghost", icon: "👻" },
    { name: "Steel", icon: "⚙️" },
    { name: "Fairy", icon: "✨" },
];

function getRandomPokemon() {
    return Math.floor(Math.random() * 151) + 1;
}

export default function NoteModal({ note, onSave, onClose, pokemonList }) {
    const [title, setTitle] = useState(note?.title || "");
    const [body, setBody] = useState(note?.body || "");
    const [typeName, setTypeName] = useState(note?.type || "Normal");
    const [dueDate, setDueDate] = useState(note?.dueDate || "");
    const [selectedPokemonId, setSelectedPokemonId] = useState(note?.pokemonId || getRandomPokemon());
    const [pokemonSearch, setPokemonSearch] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [tasks, setTasks] = useState(note?.tasks || []);
    const [newTaskText, setNewTaskText] = useState("");
    const titleRef = useRef();

    useEffect(() => { titleRef.current?.focus(); }, []);

    const suggestions = pokemonSearch.trim() === ""
        ? []
        : pokemonList.filter(p => p.name.toLowerCase().includes(pokemonSearch.toLowerCase())).slice(0, 5);

    function handleSave() {
        if (!title.trim()) return;
        onSave({ title: title.trim(), body, type: typeName, dueDate, pokemonId: selectedPokemonId, tasks });
    }

    function addTask() {
        if (!newTaskText.trim()) return;
        setTasks(prev => [...prev, {
            id: Date.now().toString() + Math.random().toString(),
            text: newTaskText.trim(),
            completed: false
        }]);
        setNewTaskText("");
        playSound("click");
    }

    function removeTask(id) {
        setTasks(prev => prev.filter(t => t.id !== id));
        playSound("click");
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
                            placeholder="E.g. Charizard Stats..."
                        />
                    </div>

                    <div className="grid-2col">
                        <div className="input-group">
                            <label>POKÉMON TYPE</label>
                            <select value={typeName} onChange={e => setTypeName(e.target.value)}>
                                {TYPES.map(t => (
                                    <option key={t.name} value={t.name}>{t.icon} {t.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group">
                            <label>TARGET DATE</label>
                            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                        </div>
                    </div>

                    <div className="input-group" style={{ position: "relative" }}>
                        <label>COMPANION POKÉMON</label>
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                            <input
                                value={pokemonSearch}
                                onChange={e => {
                                    setPokemonSearch(e.target.value);
                                    setShowSuggestions(true);
                                }}
                                placeholder={
                                    pokemonList.find(p => p.id === selectedPokemonId)?.name || "Search companion Pokemon..."
                                }
                                onFocus={() => setShowSuggestions(true)}
                            />
                            <div style={{ display: "flex", flexShrink: 0 }}>
                                <AnimatedSprite pokemonId={selectedPokemonId} size={60} />
                            </div>
                        </div>
                        {showSuggestions && suggestions.length > 0 && (
                            <ul className="suggestions-list">
                                {suggestions.map(p => (
                                    <li
                                        key={p.id}
                                        onClick={() => {
                                            setSelectedPokemonId(p.id);
                                            setPokemonSearch(p.name);
                                            setShowSuggestions(false);
                                            playSound("click");
                                        }}
                                    >
                                        #{p.id} {p.name}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="input-group">
                        <label>LOG QUESTS / CHECKS</label>
                        <div style={{ display: "flex", gap: 10 }}>
                            <input
                                value={newTaskText}
                                onChange={e => setNewTaskText(e.target.value)}
                                placeholder="Add checklist task..."
                                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTask(); } }}
                            />
                            <button className="btn-retro" onClick={addTask} type="button" style={{ background: "#444", color: "#FFF", padding: "10px 15px", fontSize: 13 }}>
                                ADD
                            </button>
                        </div>
                        {tasks.length > 0 && (
                            <ul className="modal-tasks-list">
                                {tasks.map(t => (
                                    <li key={t.id}>
                                        <span>{t.text}</span>
                                        <button type="button" onClick={() => removeTask(t.id)} style={{ background: "none", border: "none", color: "#FF5555", cursor: "pointer", fontWeight: "bold" }}>
                                            ❌
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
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
