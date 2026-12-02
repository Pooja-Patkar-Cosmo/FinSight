export default function TransactionTable({
    records = [],
    onEdit,
    onDelete
}) {
    if (!records.length) {
        return (
            <div className="empty-state">
                No transactions found.
            </div>
        );
    }

    return (
        <div className="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {records.map((r) => (
                        <tr key={r.record_id}>
                            <td>{String(r.date).slice(0, 10)}</td>
                            <td>{r.description}</td>
                            <td>{r.category_name}</td>
                            <td>{r.category_type}</td>

                            <td
                                className={
                                    r.category_type === "income"
                                        ? "positive"
                                        : "negative"
                                }
                            >
                                ₹{Number(r.amount).toLocaleString("en-IN")}
                            </td>

                            <td>
                                <button
                                    className="text-button"
                                    onClick={() => onEdit?.(r)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="text-button danger"
                                    onClick={() => onDelete?.(r.record_id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}