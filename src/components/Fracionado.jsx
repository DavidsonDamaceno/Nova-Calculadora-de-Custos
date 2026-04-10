import React, { useState } from 'react';
import Header from './Header';
import { formatCurrency, validatePositiveNumber } from '../utils/formatters';
import styles from './Fracionado.module.css';

const Fracionado = ({ onBack }) => {
  const [formData, setFormData] = useState({
    medida: 'kg',
    quantidadeFracionada: '',
    quantidadeTotal: '',
    valorTotal: '',
  });

  const [resultado, setResultado] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpar erro do campo quando o usuário começa a digitar
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!validatePositiveNumber(formData.quantidadeFracionada)) {
      newErrors.quantidadeFracionada = 'Quantidade fracionada deve ser um número positivo';
    }

    if (!validatePositiveNumber(formData.quantidadeTotal)) {
      newErrors.quantidadeTotal = 'Quantidade total deve ser um número positivo';
    }

    if (!validatePositiveNumber(formData.valorTotal)) {
      newErrors.valorTotal = 'Valor total deve ser um número positivo';
    }

    const qFrac = parseFloat(formData.quantidadeFracionada);
    const qTotal = parseFloat(formData.quantidadeTotal);

    if (qFrac > qTotal) {
      newErrors.quantidadeFracionada = 'Quantidade fracionada não pode ser maior que a quantidade total';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const quantidadeFracionada = parseFloat(formData.quantidadeFracionada);
    const quantidadeTotal = parseFloat(formData.quantidadeTotal);
    const valorTotal = parseFloat(formData.valorTotal);

    const custoPorUnidade = valorTotal / quantidadeTotal;
    const custoFracionado = custoPorUnidade * quantidadeFracionada;

    setResultado({
      medida: formData.medida,
      quantidadeFracionada,
      quantidadeTotal,
      valorTotal,
      custoPorUnidade,
      custoFracionado,
    });
  };

  const handleLimpar = () => {
    setFormData({
      medida: 'kg',
      quantidadeFracionada: '',
      quantidadeTotal: '',
      valorTotal: '',
    });
    setResultado(null);
    setErrors({});
  };

  return (
    <div className={styles.container}>
      <Header title="Custo de Produtos Fracionado" onBack={onBack} />
      
      <div className={styles.content}>
        <form className={styles.form} onSubmit={handleCalculate}>
          <div className={styles.formGroup}>
            <label htmlFor="medida">Unidade de Medida</label>
            <select
              id="medida"
              name="medida"
              value={formData.medida}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="kg">Quilograma (kg)</option>
              <option value="g">Grama (g)</option>
              <option value="l">Litro (l)</option>
              <option value="ml">Mililitro (ml)</option>
              <option value="un">Unidade (un)</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="quantidadeFracionada">
              Quantidade Fracionada ({formData.medida})
            </label>
            <input
              type="number"
              id="quantidadeFracionada"
              name="quantidadeFracionada"
              value={formData.quantidadeFracionada}
              onChange={handleChange}
              placeholder="Ex: 250"
              step="0.01"
              min="0"
              className={errors.quantidadeFracionada ? styles.inputError : ''}
            />
            {errors.quantidadeFracionada && (
              <span className={styles.error}>{errors.quantidadeFracionada}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="quantidadeTotal">
              Quantidade Total do Produto ({formData.medida})
            </label>
            <input
              type="number"
              id="quantidadeTotal"
              name="quantidadeTotal"
              value={formData.quantidadeTotal}
              onChange={handleChange}
              placeholder="Ex: 1000"
              step="0.01"
              min="0"
              className={errors.quantidadeTotal ? styles.inputError : ''}
            />
            {errors.quantidadeTotal && (
              <span className={styles.error}>{errors.quantidadeTotal}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="valorTotal">Valor Total do Produto (R$)</label>
            <input
              type="number"
              id="valorTotal"
              name="valorTotal"
              value={formData.valorTotal}
              onChange={handleChange}
              placeholder="Ex: 50.00"
              step="0.01"
              min="0"
              className={errors.valorTotal ? styles.inputError : ''}
            />
            {errors.valorTotal && (
              <span className={styles.error}>{errors.valorTotal}</span>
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
              <span>Custo por {resultado.medida}:</span>
              <strong>{formatCurrency(resultado.custoPorUnidade)}</strong>
            </div>
            <div className={styles.resultadoItem}>
              <span>Custo de {resultado.quantidadeFracionada} {resultado.medida}:</span>
              <strong className={styles.highlight}>
                {formatCurrency(resultado.custoFracionado)}
              </strong>
            </div>
            <div className={styles.resultadoDetalhes}>
              <p>
                {resultado.quantidadeFracionada} {resultado.medida} de um total de{' '}
                {resultado.quantidadeTotal} {resultado.medida} custando{' '}
                {formatCurrency(resultado.valorTotal)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fracionado;
