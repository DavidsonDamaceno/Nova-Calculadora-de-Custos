import React, { useState } from 'react';
import Header from './Header';
import { formatCurrency, validatePositiveNumberOrZero } from '../utils/formatters';
import styles from './LucroDespesas.module.css';

const LucroDespesas = ({ onBack }) => {
  const [formData, setFormData] = useState({
    faturamento: '',
    despesas: '',
  });

  const [resultado, setResultado] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!validatePositiveNumberOrZero(formData.faturamento)) {
      newErrors.faturamento = 'Faturamento deve ser um número não-negativo';
    }

    if (!validatePositiveNumberOrZero(formData.despesas)) {
      newErrors.despesas = 'Despesas deve ser um número não-negativo';
    }

    const faturamento = parseFloat(formData.faturamento);
    const despesas = parseFloat(formData.despesas);

    if (despesas > faturamento) {
      newErrors.despesas = 'Despesas não podem ser maiores que o faturamento';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const faturamento = parseFloat(formData.faturamento);
    const despesas = parseFloat(formData.despesas);

    const lucro = faturamento - despesas;
    const porcentagemLucro = faturamento > 0 ? (lucro / faturamento) * 100 : 0;

    setResultado({
      faturamento,
      despesas,
      lucro,
      porcentagemLucro,
    });
  };

  const handleLimpar = () => {
    setFormData({
      faturamento: '',
      despesas: '',
    });
    setResultado(null);
    setErrors({});
  };

  return (
    <div className={styles.container}>
      <Header title="Lucro e Despesas Mensais" onBack={onBack} />
      
      <div className={styles.content}>
        <form className={styles.form} onSubmit={handleCalculate}>
          <div className={styles.infoBox}>
            <p>
              Informe o faturamento total mensal e as despesas para visualizar o lucro líquido em Real e em porcentagem.
            </p>
          </div>

          <div className={styles.section}>
            <h3>Faturamento</h3>
            <div className={styles.formGroup}>
              <label htmlFor="faturamento">Faturamento Total Mensal (R$)</label>
              <input
                type="number"
                id="faturamento"
                name="faturamento"
                value={formData.faturamento}
                onChange={handleChange}
                placeholder="Ex: 10000.00"
                step="0.01"
                min="0"
                className={errors.faturamento ? styles.inputError : ''}
              />
              {errors.faturamento && (
                <span className={styles.error}>{errors.faturamento}</span>
              )}
            </div>
          </div>

          <div className={styles.section}>
            <h3>Despesas</h3>
            <div className={styles.formGroup}>
              <label htmlFor="despesas">Despesas Totais Mensais (R$)</label>
              <input
                type="number"
                id="despesas"
                name="despesas"
                value={formData.despesas}
                onChange={handleChange}
                placeholder="Ex: 3000.00"
                step="0.01"
                min="0"
                className={errors.despesas ? styles.inputError : ''}
              />
              {errors.despesas && (
                <span className={styles.error}>{errors.despesas}</span>
              )}
            </div>
          </div>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.calculateButton}>
              Calcular
            </button>
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleLimpar}
            >
              Limpar
            </button>
          </div>
        </form>

        {resultado && (
          <div className={styles.resultado}>
            <h2>Resumo Mensal</h2>
            
            <div className={styles.resultadoGrid}>
              <div className={styles.resultadoCard}>
                <div className={styles.cardLabel}>Faturamento</div>
                <div className={styles.cardValue}>{formatCurrency(resultado.faturamento)}</div>
                <div className={styles.cardIcon}>📊</div>
              </div>

              <div className={styles.resultadoCard}>
                <div className={styles.cardLabel}>Despesas</div>
                <div className={styles.cardValue}>{formatCurrency(resultado.despesas)}</div>
                <div className={styles.cardIcon}>💸</div>
              </div>

              <div className={styles.resultadoCard + ' ' + styles.cardHighlight}>
                <div className={styles.cardLabel}>Lucro Líquido</div>
                <div className={styles.cardValue + ' ' + styles.highlightValue}>
                  {formatCurrency(resultado.lucro)}
                </div>
                <div className={styles.cardIcon}>💰</div>
              </div>

              <div className={styles.resultadoCard + ' ' + styles.cardSecondary}>
                <div className={styles.cardLabel}>Margem de Lucro</div>
                <div className={styles.cardValue}>
                  {resultado.porcentagemLucro.toFixed(2)}%
                </div>
                <div className={styles.cardIcon}>📈</div>
              </div>
            </div>

            <div className={styles.resultadoDetalhes}>
              <h3>Análise Detalhada</h3>
              <div className={styles.detalhesItem}>
                <span>Faturamento Total:</span>
                <strong>{formatCurrency(resultado.faturamento)}</strong>
              </div>
              <div className={styles.detalhesItem}>
                <span>Menos Despesas:</span>
                <strong>{formatCurrency(resultado.despesas)}</strong>
              </div>
              <div className={styles.detalhesItem + ' ' + styles.totalItem}>
                <span>Lucro Líquido:</span>
                <strong>{formatCurrency(resultado.lucro)}</strong>
              </div>
              <div className={styles.detalhesItem}>
                <span>Porcentagem de Lucro:</span>
                <strong>{resultado.porcentagemLucro.toFixed(2)}%</strong>
              </div>
              
              <div className={styles.mensagem}>
                {resultado.lucro > 0 ? (
                  <p className={styles.positiva}>
                    ✓ Excelente! Você teve um lucro de <strong>{formatCurrency(resultado.lucro)}</strong> neste mês, 
                    representando uma margem de <strong>{resultado.porcentagemLucro.toFixed(2)}%</strong> sobre o faturamento.
                  </p>
                ) : resultado.lucro === 0 ? (
                  <p className={styles.neutra}>
                    → Atenção! Faturamento e despesas estão iguais. Não houve lucro neste mês.
                  </p>
                ) : (
                  <p className={styles.negativa}>
                    ✗ Atenção! Você teve um prejuízo de <strong>{formatCurrency(Math.abs(resultado.lucro))}</strong> neste mês.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LucroDespesas;
