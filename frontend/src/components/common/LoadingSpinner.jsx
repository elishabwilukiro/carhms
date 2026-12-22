import { LoaderCircle } from "lucide-react";

const LoadingSpinner = ({
    message = "Loading...",
    size = "medium",
    fullScreen = false,
}) => {
    const iconSize = size === "small" ? 18 : size === "large" ? 42 : 28;

    return (
        <div
            className={`d-flex flex-column align-items-center justify-content-center gap-2 ${
                fullScreen ? "min-vh-100" : "py-4"
            }`}
        >
            <LoaderCircle
                size={iconSize}
                className="text-primary loading-spin"
            />

            <span className="text-muted small">{message}</span>
        </div>
    );
};

export default LoadingSpinner;