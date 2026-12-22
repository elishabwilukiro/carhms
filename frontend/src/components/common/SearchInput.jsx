import { Search, X } from "lucide-react";

const SearchInput = ({
    value,
    onChange,
    placeholder = "Search records...",
}) => {
    return (
        <div className="input-group search-input">
            <span className="input-group-text bg-white border-end-0">
                <Search size={18} className="text-muted" />
            </span>

            <input
                type="search"
                className="form-control border-start-0 border-end-0"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
            />

            {value && (
                <button
                    type="button"
                    className="btn btn-white border border-start-0"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                >
                    <X size={17} />
                </button>
            )}
        </div>
    );
};

export default SearchInput;