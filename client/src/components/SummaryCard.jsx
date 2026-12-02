export default function SummaryCard({ label, value, currency = true }) {
    const displayValue = currency
        ? `₹${Number(value ?? 0).toLocaleString("en-IN")}`
        : value;

    return (
        <article className="summary-card">
            <p>{label}</p>
            <strong>{displayValue}</strong>
        </article>
    );
}