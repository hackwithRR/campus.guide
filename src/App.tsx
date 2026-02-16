import { useState } from "react";
import Compass from "./components/Compass";
import { locations } from "./utils/graph";
import { getAngle, getDistance } from "./utils/pathfinder";


type Point = {
  x: number;
  y: number;
};

export default function App() {
  const [user, setUser] = useState<Point>({ x: 300, y: 300 });
  const [targetName, setTargetName] = useState<string | null>(null);

  const target = targetName ? locations[targetName] : null;

  const angle = target
    ? getAngle(user.x, user.y, target.x, target.y)
    : 0;

  const distance = target
    ? Math.floor(getDistance(user.x, user.y, target.x, target.y))
    : 0;

  const animateMove = (x: number, y: number) => {
    const steps = 20;
    const dx = (x - user.x) / steps;
    const dy = (y - user.y) / steps;
    let count = 0;

    const interval = setInterval(() => {
      setUser((prev) => ({
        x: prev.x + dx,
        y: prev.y + dy,
      }));

      count++;
      if (count >= steps) clearInterval(interval);
    }, 16);
  };

  return (
    <div className="app">
      {/* Distance Pill */}
      {target && (
        <div className="distance-pill">
          {targetName} • {distance} m
        </div>
      )}

      {/* Map */}
      <div
        className="map-container"
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          animateMove(
            e.clientX - rect.left,
            e.clientY - rect.top
          );
        }}
      >
        <img
          src="/blueprint.png"
          alt="Campus Blueprint"
          className="map-image"
        />

        {/* Path */}
        {target && (
          <div
            className="path-line"
            style={{
              left: user.x,
              top: user.y,
              width: distance,
              transform: `rotate(${angle}deg)`,
            }}
          />
        )}

        {/* User */}
        <div
          className="glow-dot"
          style={{ left: user.x, top: user.y }}
        />

        {/* Target */}
        {target && (
          <div
            className="target-dot"
            style={{ left: target.x, top: target.y }}
          />
        )}

        {target && <Compass angle={angle} />}
      </div>

      {/* Bottom Sheet */}
      <div className="bottom-sheet">
        {Object.keys(locations).map((name) => (
          <button
            key={name}
            className={`location-btn ${
              name === targetName ? "active" : ""
            }`}
            onClick={() => {
              setTargetName(name);
              if (navigator.vibrate) navigator.vibrate(40);
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
