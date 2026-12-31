import styles from './SystemLogPage.module.css';
import SystemLog from '../../components/SystemLog/SystemLog';

const SystemLogPage = () => {
    return (
      <div className={styles.systemPage}>
        <SystemLog />
      </div>
    );
};

export default SystemLogPage;
