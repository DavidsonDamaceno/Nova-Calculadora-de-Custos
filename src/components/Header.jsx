import React from 'react';
import styles from './Header.module.css';

const Header = ({ title, onBack }) => {
  return (
    <div className={styles.header}>
      <button className={styles.backButton} onClick={onBack} title="Voltar ao menu">
        ← Voltar
      </button>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.spacer}></div>
    </div>
  );
};

export default Header;
