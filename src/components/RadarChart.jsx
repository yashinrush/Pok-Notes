import React from "react";

export default function RadarChart({ stats, color = "#FF3E3E" }) {
    if (!stats || stats.length === 0) return null;

    const center = 100;
    const maxRadius = 60;
    const maxValue = 160; // Max stat cap for calculation
    const numAxes = stats.length;

    // Helper to get X and Y coordinates
    const getCoordinates = (index, value) => {
        const percentage = Math.min(maxValue, value) / maxValue;
        const radius = maxRadius * percentage;
        const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        return { x, y };
    };

    // Calculate grid polygons (25%, 50%, 75%, 100%)
    const gridLevels = [0.25, 0.5, 0.75, 1];
    const gridPoints = gridLevels.map(level => {
        return Array.from({ length: numAxes })
            .map((_, i) => {
                const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
                const x = center + maxRadius * level * Math.cos(angle);
                const y = center + maxRadius * level * Math.sin(angle);
                return `${x},${y}`;
            })
            .join(" ");
    });

    // Calculate stat polygon points
    const statPoints = stats
        .map((s, idx) => {
            const { x, y } = getCoordinates(idx, s.value);
            return `${x},${y}`;
        })
        .join(" ");

    // Get label positions (outside the max radius)
    const getLabelPosition = (index) => {
        const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2;
        const labelRadius = maxRadius + 18;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);

        // Adjust text-anchor alignment based on position
        let textAnchor = "middle";
        if (Math.cos(angle) > 0.1) textAnchor = "start";
        if (Math.cos(angle) < -0.1) textAnchor = "end";

        // Adjust vertical alignment
        let dy = "0.35em";
        if (Math.sin(angle) < -0.9) dy = "-0.2em";
        if (Math.sin(angle) > 0.9) dy = "0.9em";

        return { x, y, textAnchor, dy };
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", margin: "10px 0" }}>
            <svg viewBox="0 0 200 210" style={{ width: "100%", maxWidth: 320, background: "rgba(0,0,0,0.03)", borderRadius: 8, padding: 5, border: "2px solid #222" }}>
                {/* Grid Polygons */}
                {gridPoints.map((points, idx) => (
                    <polygon
                        key={idx}
                        points={points}
                        fill="none"
                        stroke="#8c9c99"
                        strokeWidth="1"
                        strokeDasharray={idx === 3 ? "none" : "2,2"}
                    />
                ))}

                {/* Grid Axis Lines */}
                {Array.from({ length: numAxes }).map((_, i) => {
                    const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
                    const x = center + maxRadius * Math.cos(angle);
                    const y = center + maxRadius * Math.sin(angle);
                    return (
                        <line
                            key={i}
                            x1={center}
                            y1={center}
                            x2={x}
                            y2={y}
                            stroke="#8c9c99"
                            strokeWidth="1"
                        />
                    );
                })}

                {/* Stats Polygon */}
                <polygon
                    points={statPoints}
                    fill={color}
                    fillOpacity="0.45"
                    stroke={color}
                    strokeWidth="3"
                />

                {/* Stat Vertices dots */}
                {stats.map((s, idx) => {
                    const { x, y } = getCoordinates(idx, s.value);
                    return (
                        <circle
                            key={idx}
                            cx={x}
                            cy={y}
                            r="3.5"
                            fill="#FFF"
                            stroke={color}
                            strokeWidth="2"
                        />
                    );
                })}

                {/* Labels */}
                {stats.map((s, idx) => {
                    const { x, y, textAnchor, dy } = getLabelPosition(idx);
                    const displayName = s.name.replace("SPECIAL ", "S-");
                    return (
                        <g key={idx}>
                            <text
                                x={x}
                                y={y}
                                textAnchor={textAnchor}
                                dy={dy}
                                fontSize="7"
                                fill="#222"
                                fontWeight="bold"
                                fontFamily="monospace"
                            >
                                {displayName}
                            </text>
                            <text
                                x={x}
                                y={y + 7}
                                textAnchor={textAnchor}
                                dy={dy}
                                fontSize="6.5"
                                fill="#222"
                                fontWeight="bold"
                                fontFamily="monospace"
                            >
                                [{s.value}]
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
