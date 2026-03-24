import { useEffect, useState } from 'react';
import FormattedTime from './components/FormattedTime/FormattedTime';
import styles from './App.module.scss';

const App = () => {
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);
  const [startedAt, setStartedAt] = useState(null);

  const start = () => {
    if (timer) {
      return;
    }

    const currentStartedAt = Date.now() - time;
    setStartedAt(currentStartedAt);

    const newTimer = setInterval(() => {
      setTime(Date.now() - currentStartedAt);
    }, 10);

    setTimer(newTimer);
  };

  const stop = () => {
    if (timer) {
      if (startedAt !== null) {
        setTime(Date.now() - startedAt);
      }
      clearInterval(timer);
      setTimer(null);
      setStartedAt(null);
    }
  };

  const reset = () => {
    if (timer) {
      clearInterval(timer);
      setTimer(null);
    }
    setStartedAt(null);
    setTime(0);
  };

  useEffect(() => {
    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [timer]);

  return (
    <div className={styles.app}>
      <div className={styles.panel}>
        <FormattedTime time={time} />
        <div className={styles.actions}>
          <button className={styles.button} onClick={start} disabled={Boolean(timer)}>
            Start
          </button>
          <button className={styles.button} onClick={stop} disabled={!timer}>
            Stop
          </button>
          <button className={styles.button} onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
