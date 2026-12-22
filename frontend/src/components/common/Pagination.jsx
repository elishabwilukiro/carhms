import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const Pagination = ({
    currentPage = 1,
    lastPage = 1,
    onPageChange,
}) => {
    if (lastPage <= 1) return null;

    const pages = Array.from(
        { length: lastPage },
        (_, index) => index + 1
    );

    return (
        <nav aria-label="Table pagination">
            <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button
                        type="button"
                        className="page-link"
                        disabled={currentPage === 1}
                        onClick={() => onPageChange(currentPage - 1)}
                    >
                        <ChevronLeft size={16} />
                    </button>
                </li>

                {pages.map((page) => (
                    <li
                        key={page}
                        className={`page-item ${
                            currentPage === page ? "active" : ""
                        }`}
                    >
                        <button
                            type="button"
                            className="page-link"
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    </li>
                ))}

                <li
                    className={`page-item ${
                        currentPage === lastPage ? "disabled" : ""
                    }`}
                >
                    <button
                        type="button"
                        className="page-link"
                        disabled={currentPage === lastPage}
                        onClick={() => onPageChange(currentPage + 1)}
                    >
                        <ChevronRight size={16} />
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Pagination;