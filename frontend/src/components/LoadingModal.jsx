import "./LoadingModal.css";
import { TailSpin } from "react-loader-spinner";

const LoadingModal = ({ visible, message }) => {
    if (!visible) return null;

    return (
        <div className="loading-overlay">
            <div className="loading-box">
                <div className="spinner-wrapper">
                    <TailSpin
                        height={50}
                        width={50}
                        color="#ff7b00"
                        ariaLabel="loading"
                    />
                </div>
                <h2>{message}</h2>
                <p>Please wait while Secureinbox AI processes your request...</p>
            </div>
        </div>
    );
};

export default LoadingModal;