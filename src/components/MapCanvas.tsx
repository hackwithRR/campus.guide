import blueprint from "../assets/blueprint.png";
import UserDot from "./UserDot";
import { nodes } from "../utils/graph";

export default function MapCanvas({ user }) {
    return (
        <div style={{ position: "relative" }}>
            <img src={blueprint} style={{ width: "100%" }} />
            <UserDot x={nodes[user].x} y={nodes[user].y} />
        </div>
    );
}
