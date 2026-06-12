import React from "react";

const BADGES = [
    { name: "Boulder", emoji: "🪨", color: "#A8A878", types: ["Rock", "Ground", "Steel"], desc: "Complete Rock, Ground or Steel notes" },
    { name: "Cascade", emoji: "💧", color: "#6890F0", types: ["Water", "Ice"], desc: "Complete Water or Ice notes" },
    { name: "Volcano", emoji: "🔥", color: "#F08030", types: ["Fire", "Dragon"], desc: "Complete Fire or Dragon notes" },
    { name: "Thunder", emoji: "⚡", color: "#F8D030", types: ["Electric"], desc: "Complete Electric notes" },
    { name: "Rainbow", emoji: "🌈", color: "#78C850", types: ["Grass", "Fairy"], desc: "Complete Grass or Fairy notes" },
    { name: "Marsh", emoji: "🔮", color: "#F85888", types: ["Psychic"], desc: "Complete Psychic notes" },
    { name: "Soul", emoji: "👻", color: "#705898", types: ["Ghost", "Poison", "Dark"], desc: "Complete Ghost, Poison or Dark notes" },
    { name: "Earth", emoji: "👑", color: "#C03028", types: ["Normal", "Fighting"], desc: "Complete Normal or Fighting notes" }
];

export default function TrainerCard({ notes, capturedIds }) {
    const totalNotes = notes.length;
    const caughtCount = capturedIds.length;
    
    let totalTasksCompleted = 0;
    notes.forEach(note => {
        if (note.tasks) {
            totalTasksCompleted += note.tasks.filter(t => t.completed).length;
        }
    });

    const totalExp = (totalTasksCompleted * 15) + (caughtCount * 50);
    const expPerLevel = 100;
    const level = Math.floor(totalExp / expPerLevel) + 1;
    const currentLevelExp = totalExp % expPerLevel;

    const isBadgeUnlocked = (badge) => {
        return notes.some(note => {
            const isMatchingType = badge.types.includes(note.type);
            const hasTasks = note.tasks && note.tasks.length > 0;
            const allCompleted = hasTasks && note.tasks.every(t => t.completed);
            return isMatchingType && allCompleted;
        });
    };

    return (
        <div className="trainer-card" style={{
            background: "#f4f1ea", /* Retro cardstock paper color */
            border: "4px solid #2A2A2A",
            borderRadius: "8px",
            padding: "15px",
            boxShadow: "inset 1px 1px 0px #fff, 3px 3px 0px rgba(0,0,0,0.15)",
            color: "#222",
            position: "relative",
            overflow: "hidden"
        }}>
            {/* Retro card border layout */}
            <div style={{
                border: "2px solid #b8b2a6",
                padding: "10px",
                height: "100%"
            }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #222", paddingBottom: 6, marginBottom: 12 }}>
                    <span style={{ fontWeight: "900", fontSize: 13, letterSpacing: "1px", textTransform: "uppercase" }}>TRAINER LICENSE</span>
                    <span style={{ fontSize: 11, fontWeight: "bold" }}>N°. 08250</span>
                </div>

                {/* Level / EXP Progress */}
                <div style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                        <span style={{ fontSize: 16, fontWeight: "900" }}>LEVEL {level}</span>
                        <span style={{ fontSize: 11, fontWeight: "bold" }}>{currentLevelExp}/{expPerLevel} EXP</span>
                    </div>
                    <div style={{ height: 10, background: "#fff", border: "2px solid #222", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{
                            height: "100%",
                            width: `${(currentLevelExp / expPerLevel) * 100}%`,
                            background: "#00cc66",
                            transition: "width 0.4s ease"
                        }}></div>
                    </div>
                </div>

                {/* Statistics Box */}
                <div style={{
                    background: "#e8e5dc",
                    border: "2px solid #222",
                    padding: "8px",
                    borderRadius: "4px",
                    marginBottom: 12,
                    fontSize: "11px",
                    lineHeight: "1.4",
                    fontWeight: "bold"
                }}>
                    <div>DATA NOTES FILED: {totalNotes}</div>
                    <div>COMPLETED CAPTURES: {caughtCount}</div>
                    <div>QUESTS COMPLETED: {totalTasksCompleted}</div>
                </div>

                {/* Badges Cabinet */}
                <div style={{ borderTop: "1.5px dashed #b8b2a6", paddingTop: 8 }}>
                    <div style={{ fontSize: 10, fontWeight: "900", color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                        GYM BADGES UNLOCKED ({BADGES.filter(isBadgeUnlocked).length}/8)
                    </div>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 6
                    }}>
                        {BADGES.map(badge => {
                            const unlocked = isBadgeUnlocked(badge);
                            return (
                                <div
                                    key={badge.name}
                                    title={`${badge.name} Badge: ${badge.desc}`}
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        padding: "4px 0",
                                        background: unlocked ? "#FFF" : "rgba(0,0,0,0.05)",
                                        border: unlocked ? `2.5px solid ${badge.color}` : "2px dashed #b8b2a6",
                                        borderRadius: "6px",
                                        transition: "all 0.2s ease"
                                    }}
                                >
                                    <span style={{
                                        fontSize: 18,
                                        opacity: unlocked ? 1 : 0.15,
                                        filter: unlocked ? "none" : "grayscale(100%)",
                                        transform: unlocked ? "scale(1.05)" : "scale(1)"
                                    }}>
                                        {badge.emoji}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Decorative barcode for identification ticket authenticity */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 12 }}>
                    <div style={{
                        width: "100%",
                        height: "15px",
                        backgroundImage: "repeating-linear-gradient(90deg, #222, #222 2px, transparent 2px, transparent 6px)",
                        backgroundPosition: "center"
                    }} />
                    <span style={{ fontSize: 8, color: "#888", letterSpacing: "2px", marginTop: 2 }}>*POKEDEX-NOTES*</span>
                </div>

            </div>
        </div>
    );
}
