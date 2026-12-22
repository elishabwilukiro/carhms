import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumb = ({ items = [] }) => {
    const location = useLocation();

    const generatedItems = items.length
        ? items
        : location.pathname
            .split("/")
            .filter(Boolean)
            .map((segment, index, segments) => ({
                label: segment
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (letter) => letter.toUpperCase()),
                path: "/" + segments.slice(0, index + 1).join("/"),
            }));

    return (
        <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb align-items-center mb-0">
                <li className="breadcrumb-item">
                    <Link to="/" className="text-decoration-none">
                        <Home size={15} />
                    </Link>
                </li>

                {generatedItems.map((item, index) => {
                    const last = index === generatedItems.length - 1;

                    return (
                        <li
                            key={item.path ?? item.label}
                            className={`breadcrumb-item ${
                                last ? "active" : ""
                            }`}
                            aria-current={last ? "page" : undefined}
                        >
                            {!last && item.path ? (
                                <Link
                                    to={item.path}
                                    className="text-decoration-none"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                item.label
                            )}

                            {!last && (
                                <ChevronRight
                                    size={13}
                                    className="ms-2 text-muted"
                                />
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumb;