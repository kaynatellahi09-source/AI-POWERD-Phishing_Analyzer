import "./ProgressModal.css";

const ProgressModal = ({
    visible,
    stage,
    current,
    total,
    message,
}) => {

    if (!visible) return null;

    const percentage =
        total > 0
            ? Math.round((current / total) * 100)
            : 0;

    return (

        <div className="progress-overlay">

            <div className="progress-modal">

                <h2>Processing Inbox</h2>

                <p>{message}</p>

                {total > 0 && (

                    <>

                        <div className="progress-bar">

                            <div
                                className="progress-fill"
                                style={{
                                    width: `${percentage}%`,
                                }}
                            />

                        </div>

                        <h3>

                            {current} / {total}

                        </h3>

                    </>

                )}

                <small>

                    {stage}

                </small>

            </div>

        </div>

    );

};

export default ProgressModal;