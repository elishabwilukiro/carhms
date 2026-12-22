import { Eye, Pencil, Archive } from "lucide-react";

import LoadingSpinner from "./LoadingSpinner";

const DataTable = ({
    columns = [],
    data = [],
    loading = false,
    onView,
    onEdit,
    onArchive,
    emptyMessage = "No records found.",
}) => {
    if (loading) {
        return <LoadingSpinner message="Loading records..." />;
    }

    return (
        <div className="table-responsive">
            <table className="table align-middle table-hover">
                <thead className="table-light">
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>
                                {column.label}
                            </th>
                        ))}

                        {(onView || onEdit || onArchive) && (
                            <th className="text-end">Actions</th>
                        )}
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td
                                colSpan={
                                    columns.length +
                                    (onView || onEdit || onArchive ? 1 : 0)
                                }
                                className="text-center text-muted py-5"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, index) => (
                            <tr key={row.id ?? index}>
                                {columns.map((column) => (
                                    <td key={column.key}>
                                        {column.render
                                            ? column.render(row[column.key], row)
                                            : row[column.key] ?? "—"}
                                    </td>
                                ))}

                                {(onView || onEdit || onArchive) && (
                                    <td className="text-end">
                                        <div className="d-inline-flex gap-1">
                                            {onView && (
                                                <button
                                                    className="btn btn-sm btn-light"
                                                    title="View"
                                                    onClick={() => onView(row)}
                                                >
                                                    <Eye size={16} />
                                                </button>
                                            )}

                                            {onEdit && (
                                                <button
                                                    className="btn btn-sm btn-light"
                                                    title="Edit"
                                                    onClick={() => onEdit(row)}
                                                >
                                                    <Pencil size={16} />
                                                </button>
                                            )}

                                            {onArchive && (
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    title="Archive"
                                                    onClick={() => onArchive(row)}
                                                >
                                                    <Archive size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;