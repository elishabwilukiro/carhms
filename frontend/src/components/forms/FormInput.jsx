import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const FormInput = ({
    label,
    name,
    value,
    onChange,
    type = "text",
    placeholder = "",
    required = false,
    disabled = false,
    error = "",
    helpText = "",
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const inputType =
        type === "password" && showPassword ? "text" : type;

    return (
        <div className="mb-3">
            {label && (
                <label htmlFor={name} className="form-label fw-semibold">
                    {label}
                    {required && <span className="text-danger ms-1">*</span>}
                </label>
            )}

            <div className={type === "password" ? "input-group" : ""}>
                <input
                    id={name}
                    name={name}
                    type={inputType}
                    value={value ?? ""}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    className={`form-control ${error ? "is-invalid" : ""}`}
                    {...props}
                />

                {type === "password" && (
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword ? "Hide password" : "Show password"
                        }
                    >
                        {showPassword
                            ? <EyeOff size={17} />
                            : <Eye size={17} />}
                    </button>
                )}
            </div>

            {error && (
                <div className="invalid-feedback d-block">
                    {error}
                </div>
            )}

            {helpText && !error && (
                <small className="text-muted">{helpText}</small>
            )}
        </div>
    );
};

export default FormInput;