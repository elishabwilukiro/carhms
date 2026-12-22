import { AlertTriangle } from "lucide-react";

const ConfirmDialog = ({
    show,
    title = "Confirm action",
    message = "Are you sure you want to continue?",
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
    loading = false,
    variant = "danger",
}) => {
    if (!show) return null;

    return (
        <div
            className="modal d-block confirm-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow">
                    <div className="modal-body p-4 text-center">
                        <div className="confirm-icon mx-auto mb-3">
                            <AlertTriangle
                                size={30}
                                className="text-warning"
                            />
                        </div>

                        <h5
                            id="confirm-dialog-title"
                            className="fw-bold"
                        >
                            {title}
                        </h5>

                        <p className="text-muted mb-4">{message}</p>

                        <div className="d-flex justify-content-center gap-2">
                            <button
                                type="button"
                                className="btn btn-light px-4"
                                onClick={onCancel}
                                disabled={loading}
                            >
                                {cancelText}
                            </button>

                            <button
                                type="button"
                                className={`btn btn-${variant} px-4`}
                                onClick={onConfirm}
                                disabled={loading}
                            >
                                {loading ? "Processing..." : confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;