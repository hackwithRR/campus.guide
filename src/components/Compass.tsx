type CompassProps = {
  angle: number;
};

export default function Compass({ angle }: CompassProps) {
  return (
    <div
      style={{
        position: "fixed",   // 👈 key change
        bottom: "100px",
        right: "20px",
        width: "65px",
        height: "65px",
        borderRadius: "50%",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
        zIndex: 9999,        // 👈 ensures visibility
      }}
    >
      <div
        style={{
          fontSize: "26px",
          transform: `rotate(${angle}deg)`,
          transition: "transform 0.2s linear",
        }}
      >
        ➤
      </div>
    </div>
  );
}
