export default function DestinationSelector({ setTarget }) {
    return (
        <select onChange={(e) => setTarget(e.target.value)}>
            <option value="">Select Destination</option>
            <option value="A">Block A</option>
            <option value="B">Library</option>
            <option value="C">Lab</option>
            <option value="D">Canteen</option>
        </select>
    );
}
