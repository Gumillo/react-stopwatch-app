import styles from './FormattedTime.module.scss';

const pad = (value, width = 2) => String(value).padStart(width, '0');

const formatTime = (milliseconds) => {
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor((milliseconds % 3600000) / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);
  const ms = milliseconds % 1000;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(ms, 3)}`;
};

const FormattedTime = ({ time }) => {
  return <div className={styles.time}>{formatTime(time)}</div>;
};

export default FormattedTime;
