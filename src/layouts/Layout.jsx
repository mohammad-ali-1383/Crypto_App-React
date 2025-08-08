import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <div>
      <header className={styles.header}>
        <h1>Crypto App</h1>
        <p>React.js</p>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>Developed by Mohammad Ali Ghorbanzadeh</p>
      </footer>
    </div>
  );
}

export default Layout;
