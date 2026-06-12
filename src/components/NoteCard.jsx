import React from "react";
import AnimatedSprite from "./AnimatedSprite";

const TYPE_COLORS = {
    All: { bg: "#777777", text: "#FFF" },
    Fire: { bg: "#FF3D00", text: "#FFF" },
    Water: { bg: "#29A8FF", text: "#FFF" },
    Grass: { bg: "#78C850", text: "#FFF" },
    Electric: { bg: "#FFCC00", text: "#000" },
    Psychic: { bg: "#F85888", text: "#FFF" },
    Ice: { bg: "#98D8D8", text: "#000" },
    Dragon: { bg: "#7038F8", text: "#FFF" },
    Dark: { bg: "#705848", text: "#FFF" },
    Normal: { bg: "#A8A878", text: "#000" },
    Fighting: { bg: "#C03028", text: "#FFF" },
    Poison: { bg: "#A040A0", text: "#FFF" },
    Ground: { bg: "#E0C068", text: "#000" },
    Ghost: { bg: "#705898", text: "#FFF" },
    Steel: { bg: "#B8B8D0", text: "#000" },
    Fairy: { bg: "#EE99AC", text: "#000" },
};

export default function NoteCard({ note, type, onEdit, onDelete, onView }) {
    const c = TYPE_COLORS[type.name] || TYPE_COLORS.Normal;
    const totalTasks = note.tasks?.length || 0;
    const completedTasks = note.tasks?.filter(t => t.completed).length || 0;
    const isCaptured = totalTasks > 0 && completedTasks === totalTasks;

    const remainingTasks = totalTasks - completedTasks;
    const hpPercent = totalTasks > 0 ? Math.round((remainingTasks / totalTasks) * 100) : 100;

    const getHpColor = (pct) => {
        if (pct > 50) return "#00FF66"; // Green
        if (pct > 20) return "#FFCC00"; // Yellow
        return "#FF3333"; // Red
    };

    return (
        <div className="note-card" onClick={() => onView(note)} style={{ 
            cursor: 'pointer',
            borderTop: `4px solid ${c.bg}` // physical color trim on top
        }}>
            <div className="card-header">
                <AnimatedSprite pokemonId={note.pokemonId} size={60} />
                <div className="card-title-group" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <h3 className="card-title" style={{ fontSize: 16 }}>{note.title || "UNTITLED LOG"}</h3>
                    <div className="badge-row">
                        <span className="type-badge" style={{ 
                            background: c.bg, 
                            color: c.text,
                            fontSize: "10px",
                            padding: "2px 6px"
                        }}>
                            {type.name.toUpperCase()}
                        </span>
                        {note.dueDate && (
                            <span className="date-badge" style={{ fontSize: "10px" }}>DUE: {note.dueDate}</span>
                        )}
                        {isCaptured && (
                            <span className="capture-badge" style={{
                                background: "#FF3333",
                                color: "#FFF",
                                border: "2px solid #000",
                                padding: "1px 6px",
                                fontSize: "10px",
                                fontWeight: "bold",
                                borderRadius: "4px"
                            }}>
                                🔴 CAUGHT
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Health Meter (Checklist tasks) */}
            {totalTasks > 0 && (
                <div className="card-exp-row" onClick={e => e.stopPropagation()}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", fontWeight: "bold" }}>
                        <span>WILD HEALTH STATUS</span>
                        <span>{remainingTasks}/{totalTasks} HP ({hpPercent}%)</span>
                    </div>
                    <div className="exp-bar-outer" style={{ height: 10 }}>
                        <div className="exp-bar-inner" style={{
                            width: `${hpPercent}%`,
                            background: getHpColor(hpPercent),
                            transition: "width 0.3s ease"
                        }}></div>
                    </div>
                </div>
            )}

            <div className="card-body" style={{ color: "#333", fontSize: "19px" }}>
                <p>{note.body || <span style={{opacity: 0.5, fontStyle: "italic"}}>No data entries.</span>}</p>
            </div>

            <div className="card-footer">
                <span className="timestamp" style={{ fontSize: "11px", fontWeight: "bold" }}>LOG_ID: #{note.id.slice(-5)}</span>
                <div className="card-actions" style={{ display: "flex", gap: 8 }}>
                    <button className="btn-retro edit" onClick={(e) => { e.stopPropagation(); onEdit(note); }}>EDIT</button>
                    <button className="btn-retro delete" onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}>DELETE</button>
                </div>
            </div>
        </div>
    );
}
