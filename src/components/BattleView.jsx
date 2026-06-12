import React, { useState, useEffect } from "react";
import AnimatedSprite from "./AnimatedSprite";
import { playSound } from "../utils/soundEngine";

export default function BattleView({ note, trainerLevel, onToggleTask }) {
    const totalTasks = note.tasks?.length || 0;
    const completedTasks = note.tasks?.filter(t => t.completed).length || 0;
    const remainingTasks = totalTasks - completedTasks;
    const isCaptured = totalTasks > 0 && remainingTasks === 0;

    const [battleLog, setBattleLog] = useState("");
    const [enemyEffect, setEnemyEffect] = useState(""); // "hit", "capture-shake", "captured", "none"
    const [ballShakeCount, setBallShakeCount] = useState(0);

    // Initial load message
    useEffect(() => {
        if (isCaptured) {
            setBattleLog(`GOTCHA! Wild Pokemon was captured!`);
            setEnemyEffect("captured");
        } else {
            setBattleLog(`A wild Pokemon appeared! Complete quests to weaken it.`);
        }
    }, [note.id]);

    const handleTaskChange = (taskId, taskText, wasCompleted) => {
        onToggleTask(note.id, taskId);

        if (!wasCompleted) {
            playSound("hit");
            setEnemyEffect("hit");
            setBattleLog(`Companion used STUDY BURST! Inflicted damage for: "${taskText}"!`);
            
            setTimeout(() => {
                setEnemyEffect("");
                if (remainingTasks === 1) {
                    triggerCaptureSequence();
                }
            }, 500);
        } else {
            playSound("click");
            setBattleLog(`Restored task: "${taskText}". Wild Pokemon recovered health.`);
            if (isCaptured) {
                setEnemyEffect("");
            }
        }
    };

    const triggerCaptureSequence = () => {
        setBattleLog(`Wild Pokemon is weak! Throwing PokeBall...`);
        setEnemyEffect("capture-shake");
        setBallShakeCount(1);
        playSound("shake");

        setTimeout(() => {
            setBallShakeCount(2);
            playSound("shake");
        }, 800);

        setTimeout(() => {
            setBallShakeCount(3);
            playSound("shake");
        }, 1600);

        setTimeout(() => {
            setEnemyEffect("captured");
            playSound("capture");
            setBattleLog(`Success! All quests solved. Pokemon captured and registered in Dex!`);
        }, 2400);
    };

    const hpPercent = totalTasks > 0 ? Math.round((remainingTasks / totalTasks) * 100) : 100;
    const getHpColor = (pct) => {
        if (pct > 50) return "#00FF66";
        if (pct > 20) return "#FFCC00";
        return "#FF3333";
    };

    return (
        <div className="battle-arena" style={{
            background: "#C4DFD2",
            border: "4px solid #2A2A2A",
            borderRadius: 8,
            padding: 15,
            fontFamily: "'Share Tech Mono', monospace",
            color: "#222",
            display: "flex",
            flexDirection: "column",
            gap: 15,
            position: "relative",
            overflow: "hidden"
        }}>
            {/* Screen static/glass glare overlay */}
            <div className="main-screen-crt" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }} />

            {/* Battle Field */}
            <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 10, minHeight: 180, position: "relative", zIndex: 2 }}>
                
                {/* Enemy Side (Top Right) */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingLeft: 10 }}>
                    {/* Enemy HP Status Box */}
                    <div style={{
                        background: "#FFF",
                        border: "3px solid #222",
                        borderRadius: 4,
                        padding: "6px 10px",
                        width: "150px",
                        boxShadow: "2px 2px 0px rgba(0,0,0,0.1)"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: 11 }}>
                            <span>WILD POKÉMON</span>
                            <span>Lv{totalTasks || 5}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                            <span style={{ fontSize: 9, fontWeight: "bold", color: "#FF5555" }}>HP</span>
                            <div style={{ flex: 1, height: 8, background: "#DDD", border: "1.5px solid #222", borderRadius: 2, overflow: "hidden" }}>
                                <div style={{
                                    height: "100%",
                                    width: `${hpPercent}%`,
                                    background: getHpColor(hpPercent),
                                    transition: "width 0.3s ease"
                                }}></div>
                            </div>
                        </div>
                        <div style={{ fontSize: 9, textAlign: "right", marginTop: 2, fontWeight: "bold" }}>
                            {remainingTasks}/{totalTasks} HP
                        </div>
                    </div>

                    {/* Enemy Sprite with Animation State */}
                    <div style={{ paddingRight: 20 }} className={`battle-enemy ${enemyEffect}`}>
                        {enemyEffect === "captured" ? (
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                <span style={{ fontSize: 32, animation: "pulseLens 1.2s infinite alternate" }}>🔴</span>
                                <span style={{ fontSize: 9, fontWeight: "bold", background: "#FF3333", color: "#FFF", padding: "1px 4px", border: "1px solid #000" }}>CAUGHT!</span>
                            </div>
                        ) : enemyEffect === "capture-shake" ? (
                            <div style={{
                                fontSize: 32,
                                display: "inline-block",
                                animation: "wobblePoke 0.5s infinite",
                                transformOrigin: "bottom center"
                            }}>
                                🔴
                                <div style={{ fontSize: 9, fontWeight: "bold", color: "#222" }}>SHAKING {ballShakeCount}...</div>
                            </div>
                        ) : (
                            <AnimatedSprite pokemonId={note.pokemonId} size={80} />
                        )}
                    </div>
                </div>

                {/* Player Side (Bottom Left) */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingRight: 10 }}>
                    {/* Player Sprite */}
                    <div style={{ paddingLeft: 20, transform: "scaleX(-1)" }}>
                        <AnimatedSprite pokemonId={note.pokemonId === 1 ? 4 : 1} size={85} />
                    </div>

                    {/* Player HP Status Box */}
                    <div style={{
                        background: "#FFF",
                        border: "3px solid #222",
                        borderRadius: 4,
                        padding: "6px 10px",
                        width: "150px",
                        boxShadow: "2px 2px 0px rgba(0,0,0,0.1)"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: 11 }}>
                            <span>PARTNER</span>
                            <span>Lv{trainerLevel}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                            <span style={{ fontSize: 9, fontWeight: "bold", color: "#00FF66" }}>HP</span>
                            <div style={{ flex: 1, height: 8, background: "#DDD", border: "1.5px solid #222", borderRadius: 2, overflow: "hidden" }}>
                                <div style={{
                                    height: "100%",
                                    width: "100%",
                                    background: "#00FF66"
                                }}></div>
                            </div>
                        </div>
                        <div style={{ fontSize: 9, textAlign: "right", marginTop: 2, fontWeight: "bold" }}>
                            100/100 HP
                        </div>
                    </div>
                </div>

            </div>

            {/* Battle Console / Textbox */}
            <div style={{
                background: "#F8F8F8",
                border: "3px solid #222",
                borderRadius: 4,
                padding: 10,
                fontSize: 13,
                lineHeight: "1.4",
                minHeight: 48,
                position: "relative",
                zIndex: 2,
                boxShadow: "inset 0px 0px 5px rgba(0,0,0,0.15)"
            }}>
                <div style={{ borderBottom: "1px dashed #DDD", paddingBottom: 4, marginBottom: 4, fontSize: 9, color: "#888", fontWeight: "bold" }}>
                    BATTLE CONSOLE
                </div>
                <strong style={{ textTransform: "uppercase" }}>{battleLog}</strong>
            </div>

            {/* Checklist Tasks Interactive Panel */}
            <div style={{
                background: "rgba(255,255,255,0.7)",
                border: "3px solid #222",
                borderRadius: 4,
                padding: 10,
                zIndex: 2
            }}>
                <div style={{ fontSize: 11, fontWeight: "bold", marginBottom: 6 }}>SELECT QUEST TASK TO ATTACK:</div>
                {totalTasks === 0 ? (
                    <div style={{ fontSize: 12, opacity: 0.6, fontStyle: "italic" }}>
                        No quest checklist set for this log. Edit log to add quests!
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 110, overflowY: "auto" }}>
                        {note.tasks.map(t => (
                            <label key={t.id} style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                padding: "6px 8px",
                                background: "#FFF",
                                border: "2px solid #222",
                                borderRadius: 4,
                                cursor: "pointer",
                                fontSize: "12px",
                                fontWeight: "bold",
                                transition: "transform 0.1s"
                            }} className="battle-task-label">
                                <input
                                    type="checkbox"
                                    checked={t.completed}
                                    onChange={() => handleTaskChange(t.id, t.text, t.completed)}
                                    style={{ width: 16, height: 16, cursor: "pointer" }}
                                />
                                <span style={{
                                    textDecoration: t.completed ? "line-through" : "none",
                                    opacity: t.completed ? 0.5 : 1
                                }}>
                                    {t.text}
                                </span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                @keyframes hitFlash {
                    0%, 100% { opacity: 1; filter: none; }
                    50% { opacity: 0.1; filter: sepia(1) saturate(10) hue-rotate(320deg) brightness(0.7); }
                }
                .battle-enemy.hit {
                    animation: hitFlash 0.15s steps(2) 3;
                }
                @keyframes wobblePoke {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-15deg); }
                    75% { transform: rotate(15deg); }
                }
                .battle-task-label:active {
                    transform: translateY(1.5px);
                }
            `}</style>
        </div>
    );
}
