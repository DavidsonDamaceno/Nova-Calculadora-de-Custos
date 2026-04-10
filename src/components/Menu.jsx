import React from 'react';
import styles from './Menu.module.css';

const Menu = ({ onSelectOption }) => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Calculadora de Custos</h1>
        <p className={styles.subtitle}>Escolha uma das opções abaixo</p>
        
        <div className={styles.grid}>
          <button
            className={styles.button}
            onClick={() => onSelectOption('fracionado')}
          >
            <div className={styles.icon}>📦</div>
            <h3>Custo de Produtos Fracionado</h3>
            <p>Calcule o custo de frações de produtos</p>
          </button>

          <button
            className={styles.button}
            onClick={() => onSelectOption('maoDeObra')}
          >
            <div className={styles.icon}>👷</div>
            <h3>Custo de Mão de Obra</h3>
            <p>Adicione custos de mão de obra ao produto</p>
          </button>

          <button
            className={styles.button}
            onClick={() => onSelectOption('lucro')}
          >
            <div className={styles.icon}>💰</div>
            <h3>Lucro sobre Valor de Venda</h3>
            <p>Calcule lucro em porcentagem</p>
          </button>

          <button
            className={styles.button}
            onClick={() => onSelectOption('lucroDespesas')}
          >
            <div className={styles.icon}>📊</div>
            <h3>Lucro e Despesas</h3>
            <p>Analise faturamento vs despesas</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
