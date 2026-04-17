function Toast({ message, type }) {
    if (!message) return null;

    const toastStyles = {
        success: 'bg-green-100/95 text-green-700 border-green-200',
        error: 'bg-red-100/95 text-red-700 border-red-200',
        info: 'bg-blue-100/95 text-blue-700 border-blue-200',
    };

    return (
        <div
            className={`fixed right-4 top-4 z-50 animate-[fadeIn_0.25s_ease-out] rounded-2xl border px-4 py-3 text-sm font-semibold shadow-xl backdrop-blur ${
                toastStyles[type] || toastStyles.info
            }`}
        >
            {message}
        </div>
    );
}

export default Toast;