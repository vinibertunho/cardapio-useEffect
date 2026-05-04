import Cardapio from './components/Cardapio';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <div className={styles.appContainer}>
      <Cardapio />
      </div>
    </div>
  );
}

export default App;