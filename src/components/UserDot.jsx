export default function UserDot({ x, y }) {
    return (
        <div
            style={{
                position: "absolute",
                left: x,
                top: y,
                width: 16,
                height: 16,
                background: "#00ffcc",
                borderRadius: "50%",
                boxShadow: "0 0 12px #00ffcc",
                transform: "translate(-50%, -50%)",
            }}
        />
    );
}
