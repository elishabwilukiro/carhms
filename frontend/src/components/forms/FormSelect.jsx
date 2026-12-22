const FormSelect = ({
    label,
    name,
    value,
    onChange,
    options = [],
    placeholder = "Select an option",
    required = false,
    disabled = false,
    error = "",
}) => {
    return (
        <div className="mb-3">
            <label htmlFor={name} className="form-label fw-semibold">
                {label}
                {required && <span className="text-danger ms-1">*</span>}
            </label>

            <select
                id={name}
                name={name}
                value={value ?? ""}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className={`form-select ${error ? "is-invalid" : ""}`}
            >
                <option value="">{placeholder}</option>

                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        disabled={option.disabled ?? false}
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            {error && (
                <div className="invalid-feedback">{error}</div>
            )}
        </div>
    );
};

export default FormSelect;