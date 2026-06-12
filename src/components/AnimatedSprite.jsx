import React, { useState } from "react";

export default function AnimatedSprite({ pokemonId, size = 70 }) {
    const [loaded, setLoaded] = useState(false);
    const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${pokemonId}.gif`;
    const fallbackUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

    return (
        <div className="animated-sprite-container" style={{
            width: size, height: size, position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "#E8F0F8", borderRadius: 8,
            border: "3px solid #2A2A2A",
            boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.1)",
            overflow: "hidden"
        }}>
            {!loaded && (
                <div style={{ position: "absolute", color: "#666", fontSize: 10, fontWeight: "bold" }}>
                    LOAD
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
