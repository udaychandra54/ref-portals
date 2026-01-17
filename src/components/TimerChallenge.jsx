import React, { useState, useRef } from 'react';
import ResultModal from './ResultModal';

const TimerChallenge = ({ title, targetTime }) => {
  const timeRef = useRef();
  const dialog = useRef();
  const [timerExpired, setTimerExpired] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);

  const startChallenge = () => {
    timeRef.current = setTimeout(() => {
      setTimerExpired(true);
      dialog.current.open();
    }, targetTime * 1000);
    setTimerStarted(true);
  };
  const handleStop = () => {
    clearTimeout(timeRef.current);
  };
  return (
    <>
      <ResultModal ref={dialog} result='lost' targetTime={targetTime} />
      <div className='challenge'>
        <h2>{title}</h2>
        <p>{timerExpired && 'Time is up!'}</p>
        <p id='challenge-time'>{targetTime} seconds</p>
        <p>
          <button onClick={timerStarted ? handleStop : startChallenge}>
            {timerStarted ? 'Stop' : 'Start'} challenge
          </button>
        </p>
        <p>{timerStarted ? 'Time is running...' : ' Inactive time'}</p>
      </div>
    </>
  );
};

export default TimerChallenge;
