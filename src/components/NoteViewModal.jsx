import React, { useState, useEffect } from "react";
import AnimatedSprite from "./AnimatedSprite";
import RadarChart from "./RadarChart";
import BattleView from "./BattleView";
import { playPokemonCry } from "../utils/soundEngine";

const TYPE_COLORS = {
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

export default function NoteViewModal({ note, trainerLevel, onClose, onToggleTask }) {
    const c = TYPE_COLORS[note.type] || { bg: "#A8A878", text: "#333" };
    const [stats, setStats] = useState(null);
    const [loadingStats, setLoadingStats] = useState(true);
    const [activeTab, setActiveTab] = useState("diagnostics"); // "diagnostics" or "battle"

    // Play Pokémon Cry on Mount
    useEffect(() => {
        playPokemonCry(note.pokemonId);

        setLoadingStats(true);
        fetch(`https://pokeapi.co/api/v2/pokemon/${note.pokemonId}`)
            .then(res => res.json())
            .then(data => {
                const parsedStats = data.stats.map(s => ({
                    name: s.stat.name.toUpperCase().replace("-", " "),
                    value: s.base_stat
                }));
                setStats(parsedStats);
                setLoadingStats(false);
            })
            .catch(() => {
                // Fallback stats
                setStats([
                    { name: "HP", value: 65 },
                    { name: "ATTACK", value: 80 },
                    { name: "DEFENSE", value: 60 },
                    { name: "SPEED", value: 75 },
                    { name: "SPECIAL DEFENSE", value: 70 },
                    { name: "SPECIAL ATTACK", value: 65 },
                ]);
                setLoadingStats(false);
            });
    }, [note.pokemonId]);

    const totalTasks = note.tasks?.length || 0;
    const completedTasks = note.tasks?.filter(t => t.completed).length || 0;
    const isCaptured = totalTasks > 0 && completedTasks === totalTasks;

    return (
        <div className="modal-overlay" onClick={onClose} style={{ cursor: 'pointer' }}>
            <div className="modal-device" onClick={e => e.stopPropagation()} style={{ cursor: 'default' }}>
                <div className="modal-top">
                    <div className="modal-indicator"></div>
                    <h2>DATA LOG: {note.title}</h2>
                </div>

                {/* Tab Controls */}
                <div style={{
                    display: "flex",
                    background: "var(--dex-dark-red)",
                    padding: "6px 20px 0 20px",
                    gap: 6
                }}>
                    <button
                        onClick={() => setActiveTab("diagnostics")}
                        style={{
                            background: activeTab === "diagnostics" ? "var(--screen-bg)" : "rgba(0,0,0,0.4)",
                            color: activeTab === "diagnostics" ? "#222" : "#FFF",
                            border: "3px solid var(--dex-border)",
                            borderBottom: "none",
                            borderRadius: "6px 6px 0 0",
                            padding: "6px 14px",
                            fontFamily: "inherit",
                            fontSize: "12px",
                            fontWeight: "bold",
                            cursor: "pointer"
                        }}
                    >
                        📟 DIAGNOSTICS
                    </button>
                    <button
                        onClick={() => setActiveTab("battle")}
                        style={{
                            background: activeTab === "battle" ? "var(--screen-bg)" : "rgba(0,0,0,0.4)",
                            color: activeTab === "battle" ? "#222" : "#FFF",
                            border: "3px solid var(--dex-border)",
                            borderBottom: "none",
                            borderRadius: "6px 6px 0 0",
                            padding: "6px 14px",
                            fontFamily: "inherit",
                            fontSize: "12px",
                            fontWeight: "bold",
                            cursor: "pointer"
                        }}
                    >
                        ⚔️ BATTLE ENCOUNTER
                    </button>
                </div>

                <div className="modal-screen modal-screen-crt" style={{ marginTop: 0, borderTopLeftRadius: 0 }}>
                    {activeTab === "diagnostics" ? (
                        /* Diagnostics Tab */
                        <div>
                            <div className="card-header" style={{ borderBottom: `4px solid ${c.bg}`, marginBottom: 20 }}>
                                <AnimatedSprite pokemonId={note.pokemonId} size={70} />
                                <div className="card-title-group">
                                    <h3 className="card-title" style={{ fontSize: 24 }}>{note.title}</h3>
                                    <div className="badge-row">
                                        <span className="type-badge" style={{ background: c.bg, color: c.text, fontSize: 13 }}>
                                            {note.type}
                                        </span>
                                        {note.dueDate && (
                                            <span className="date-badge" style={{ fontSize: 13 }}>DUE: {note.dueDate}</span>
                                        )}
                                        {isCaptured && (
                                            <span className="capture-badge" style={{
                                                background: "#FF3333",
                                                color: "#FFF",
                                                border: "2px solid #000",
                                                padding: "2px 6px",
                                                fontSize: "11px",
                                                fontWeight: "bold",
                                                borderRadius: "4px"
                                            }}>
                                                🔴 CAUGHT
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="card-body" style={{ fontSize: 20, minHeight: 60, padding: 0, marginBottom: 15 }}>
                                <p style={{ whiteSpace: "pre-line" }}>
                                    {note.body || <span style={{opacity: 0.5}}>No data recorded.</span>}
                                </p>
                            </div>

                            {note.tasks && note.tasks.length > 0 && (
                                <div className="view-tasks-section" style={{ background: "rgba(255, 255, 255, 0.5)" }}>
                                    <h4>QUEST CHECKLIST:</h4>
                                    {note.tasks.map(t => (
                                        <label key={t.id} className="task-checkbox-row">
                                            <input
                                                type="checkbox"
                                                checked={t.completed}
                                                onChange={() => onToggleTask(note.id, t.id)}
                                                style={{ width: 18, height: 18, cursor: 'pointer' }}
                                            />
                                            <span style={{ textDecoration: t.completed ? "line-through" : "none", opacity: t.completed ? 0.6 : 1 }}>
                                                {t.text}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            )}

                            <div className="stats-panel">
                                <h4>SYSTEM DIAGNOSTICS (BASE STATS):</h4>
                                {loadingStats ? (
                                    <div className="stats-loader">ANALYZING SIGNALS...</div>
                                ) : (
                                    <RadarChart stats={stats} color={c.bg} />
                                )}
                            </div>
                        </div>
                    ) : (
                        /* Battle Encounter Tab */
                        <BattleView 
                            note={note} 
                            trainerLevel={trainerLevel} 
                            onToggleTask={onToggleTask} 
                        />
                    )}
                </div>

                <div className="modal-bottom-controls">
                    <button className="btn-retro submit" style={{marginLeft: 'auto'}} onClick={onClose}>CLOSE SCREEN</button>
                </div>
            </div>
        </div>
    );
}
