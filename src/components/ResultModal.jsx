import { forwardRef, useImperativeHandle, useRef } from "react";

// in React 19 we no longer need to use forwardRef here but I'm using it for example
const ResultModal = forwardRef(function ResultModal(
  { result, targetTime, timeRemaining, onReset },
  ref
) {
  const dialog = useRef();

  const userLost = timeRemaining <= 0;

  const formattedTimeRemaining = (timeRemaining / 1000).toFixed(2);

  const score = Math.round((timeRemaining / (targetTime * 1000)) * 100);

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return (
    <dialog
      className="result-modal"
      ref={dialog}
      style={{ zIndex: 10 }}
      onClose={onReset}
    >
      {userLost && <h2>You Lost!</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <p>
        You stopped the timer with{" "}
        <strong>{formattedTimeRemaining} seconds left.</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>
  );
});

export default ResultModal;
