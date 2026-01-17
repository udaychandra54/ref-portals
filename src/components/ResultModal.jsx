import React, { useImperativeHandle, useRef } from 'react';

const ResultModal = ({ ref, result, targetTime }) => {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  return (
    <dialog ref={dialog} className='result-modal'>
      <h2>you {result}</h2>
      <p>
        Target time was <span>{targetTime} seconds</span>
      </p>
      <p>
        you stopped the timer with <strong>within X seconds</strong>
      </p>
      <form method='dialog'>
        <button>close</button>
      </form>
    </dialog>
  );
};

export default ResultModal;
