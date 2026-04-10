import React, { useState } from 'react';
import Header from './Header';
import { formatCurrency, validatePositiveNumber } from '../utils/formatters';
import styles from './Lucro.module.css';

const Lucro = ({ onBack }) => {
  const [formData, setFormData] = useState({
    valorProduto: '',
    porcentagemLucro: '',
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

    if (!validatePositiveNumber(formData.valorProduto)) {
      newErrors.valorProduto = 'Valor do produto deve ser um número positivo';
    }

    if (!validatePositiveNumberOrZero(formData.porcentagemLucro)) {
      newErrors.porcentagemLucro = 'Porcentagem deve ser um número não-negativo';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePositiveNumberOrZero = (value) => {
    const num = parseFloat(value);
    return !isNaN(num) && num >= 0;
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const valorProduto = parseFloat(formData.valorProduto);
    const porcentagemLucro = parseFloat(formData.porcentagemLucro);

    const lucroValor = (valorProduto * porcentagemLucro) / 100;
    const valorFinal = valorProduto + lucroValor;

    setResultado({
      valorProduto,
      porcentagemLucro,
      lucroValor,
      valorFinal,
    });
  };

  const handleLimpar = () => {
    setFormData({
      valorProduto: '',
      porcentagemLucro: '',
    });
    setResultado(null);
    setErrors({});
  };

  return (
    <div className={styles.container}>
      <Header title="Lucro sobre Valor de Venda" onBack={onBack} />
      
      <div className={styles.content}>
        <form className={styles.form} onSubmit={handleCalculate}>
          <div className={styles.infoBox}>
            <p>
              Informe o valor do produto e a porcentagem de lucro desejada para calcular o preço final de venda.
            </p>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="valorProduto">Valor do Produto ou Custo (R$)</label>
            <input
              type="number"
              id="valorProduto"
              name="valorProduto"
              value={formData.valorProduto}
              onChange={handleChange}
              placeholder="Ex: 100.00"
              step="0.01"
              min="0"
              className={errors.valorProduto ? styles.inputError : ''}
            />
            {errors.valorProduto && (
              <span className={styles.error}>{errors.valorProduto}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="porcentagemLucro">Porcentagem de Lucro (%)</label>
            <div className={styles.inputWrapper}>
              <input
                type="number"
                id="porcentagemLucro"
                name="porcentagemLucro"
                value={formData.porcentagemLucro}
                onChange={handleChange}
                placeholder="Ex: 30"
                step="0.01"
                min="0"
                className={errors.porcentagemLucro ? styles.inputError : ''}
              />
              <span className={styles.percentSymbol}>%</span>
            </div>
            {errors.porcentagemLucro && (
              <span className={styles.error}>{errors.porcentagemLucro}</span>
            )}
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
            <h2>Resultado</h2>
            
            <div className={styles.resultadoItem}>
              <span>Valor do Produto/Custo:</span>
              <strong>{formatCurrency(resultado.valorProduto)}</strong>
            </div>

            <div className={styles.resultadoItem}>
              <span>Porcentagem de Lucro:</span>
              <strong>{resultado.porcentagemLucro.toFixed(2)}%</strong>
            </div>

            <div className={styles.resultadoItem}>
              <span>Valor do Lucro:</span>
              <strong className={styles.highlightLucro}>
                {formatCurrency(resultado.lucroValor)}
              </strong>
            </div>

            <div className={styles.resultadoItem + ' ' + styles.finalValue}>
              <span>Preço de Venda (Valor Final):</span>
              <strong className={styles.highlight}>
                {formatCurrency(resultado.valorFinal)}
              </strong>
            </div>

            <div className={styles.resultadoDetalhes}>
              <p>
                Um produto com custo de {formatCurrency(resultado.valorProduto)} com margem de lucro de {resultado.porcentagemLucro.toFixed(2)}% 
                deverá ser vendido por {formatCurrency(resultado.valorFinal)} para obter um lucro de {formatCurrency(resultado.lucroValor)}.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lucro;
