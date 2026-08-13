import "./LoadingOverlay.css";

const LoadingOverlay = ({
    visible,
    title,
    message,
    progress,
}) => {
    if (!visible) return null;

    return (
        <div className="loading-overlay">
            <div className="loading-card">
                <h1>Secureinbox AI</h1>
                <h2>{title}</h2>
                <p>{message}</p>
                <div className="progress-container">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${progress}%`
                        }}
                    />
                </div>
                <h3>{progress}%</h3>
            </div>
        </div>
    );
};

export default LoadingOverlay;