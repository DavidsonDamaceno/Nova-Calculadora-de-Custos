import React, { useState } from 'react';
import Header from './Header';
import { formatCurrency, validatePositiveNumber } from '../utils/formatters';
import styles from './MaoDeObra.module.css';

const MaoDeObra = ({ onBack }) => {
  const [formData, setFormData] = useState({
    ganhoMensal: '',
    diasTrabalhados: '',
    horasDia: '',
    valorProduto: '',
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

    if (!validatePositiveNumber(formData.ganhoMensal)) {
      newErrors.ganhoMensal = 'Ganho mensal deve ser um número positivo';
    }

    if (!validatePositiveNumber(formData.diasTrabalhados)) {
      newErrors.diasTrabalhados = 'Dias trabalhados deve ser um número positivo';
    }

    if (!validatePositiveNumber(formData.horasDia)) {
      newErrors.horasDia = 'Horas por dia deve ser um número positivo';
    }

    if (!validatePositiveNumber(formData.valorProduto)) {
      newErrors.valorProduto = 'Valor do produto deve ser um número positivo';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const ganhoMensal = parseFloat(formData.ganhoMensal);
    const diasTrabalhados = parseFloat(formData.diasTrabalhados);
    const horasDia = parseFloat(formData.horasDia);
    const valorProduto = parseFloat(formData.valorProduto);

    // Calcular custo por hora
    const totalHorasMes = diasTrabalhados * horasDia;
    const custoPorHora = ganhoMensal / totalHorasMes;

    // Aqui assumimos que cada linha de "produto" leva 1 hora (você pode ajustar)
    const custoMaoDeObra = custoPorHora;
    const valorFinal = valorProduto + custoMaoDeObra;
    
    setResultado({
      ganhoMensal,
      diasTrabalhados,
      horasDia,
      valorProduto,
      custoPorHora,
      custoMaoDeObra,
      valorFinal,
      totalHorasMes,
    });
  };

  const handleLimpar = () => {
    setFormData({
      ganhoMensal: '',
      diasTrabalhados: '',
      horasDia: '',
      valorProduto: '',
    });
    setResultado(null);
    setErrors({});
  };

  return (
    <div className={styles.container}>
      <Header title="Custo de Mão de Obra" onBack={onBack} />
      
      <div className={styles.content}>
        <form className={styles.form} onSubmit={handleCalculate}>
          <div className={styles.infoBox}>
            <p>
              Preencha os dados abaixo para calcular o custo de mão de obra por hora e o valor final do produto com a mão de obra incluída.
            </p>
          </div>

          <div className={styles.section}>
            <h3>Ganho Mensal</h3>
            <div className={styles.formGroup}>
              <label htmlFor="ganhoMensal">Ganho Mensal Desejado (R$)</label>
              <input
                type="number"
                id="ganhoMensal"
                name="ganhoMensal"
                value={formData.ganhoMensal}
                onChange={handleChange}
                placeholder="Ex: 3000.00"
                step="0.01"
                min="0"
                className={errors.ganhoMensal ? styles.inputError : ''}
              />
              {errors.ganhoMensal && (
                <span className={styles.error}>{errors.ganhoMensal}</span>
              )}
            </div>
          </div>

          <div className={styles.section}>
            <h3>Jornada de Trabalho</h3>
            <div className={styles.gridForm}>
              <div className={styles.formGroup}>
                <label htmlFor="diasTrabalhados">Dias Trabalhados no Mês</label>
                <input
                  type="number"
                  id="diasTrabalhados"
                  name="diasTrabalhados"
                  value={formData.diasTrabalhados}
                  onChange={handleChange}
                  placeholder="Ex: 22"
                  step="1"
                  min="0"
                  className={errors.diasTrabalhados ? styles.inputError : ''}
                />
                {errors.diasTrabalhados && (
                  <span className={styles.error}>{errors.diasTrabalhados}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="horasDia">Horas por Dia</label>
                <input
                  type="number"
                  id="horasDia"
                  name="horasDia"
                  value={formData.horasDia}
                  onChange={handleChange}
                  placeholder="Ex: 8"
                  step="0.5"
                  min="0"
                  className={errors.horasDia ? styles.inputError : ''}
                />
                {errors.horasDia && (
                  <span className={styles.error}>{errors.horasDia}</span>
                )}
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Produto</h3>
            <div className={styles.formGroup}>
              <label htmlFor="valorProduto">Valor do Produto sem Mão de Obra (R$)</label>
              <input
                type="number"
                id="valorProduto"
                name="valorProduto"
                value={formData.valorProduto}
                onChange={handleChange}
                placeholder="Ex: 50.00"
                step="0.01"
                min="0"
                className={errors.valorProduto ? styles.inputError : ''}
              />
              {errors.valorProduto && (
                <span className={styles.error}>{errors.valorProduto}</span>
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
            <h2>Resultado</h2>
            
            <div className={styles.resultadoSecao}>
              <h3>Cálculo de Custo por Hora</h3>
              <div className={styles.resultadoItem}>
                <span>Total de horas no mês:</span>
                <strong>{resultado.totalHorasMes.toFixed(1)} horas</strong>
              </div>
              <div className={styles.resultadoItem}>
                <span>Ganho mensal desejado:</span>
                <strong>{formatCurrency(resultado.ganhoMensal)}</strong>
              </div>
              <div className={styles.resultadoItem}>
                <span>Custo por hora:</span>
                <strong className={styles.highlightCustoHora}>
                  {formatCurrency(resultado.custoPorHora)}
                </strong>
              </div>
            </div>

            <div className={styles.resultadoSecao}>
              <h3>Valor Final do Produto</h3>
              <div className={styles.resultadoItem}>
                <span>Valor do produto (sem mão de obra):</span>
                <strong>{formatCurrency(resultado.valorProduto)}</strong>
              </div>
              <div className={styles.resultadoItem}>
                <span>Custo de mão de obra (1 hora):</span>
                <strong>{formatCurrency(resultado.custoMaoDeObra)}</strong>
              </div>
              <div className={styles.resultadoItem}>
                <span>Valor final do produto:</span>
                <strong className={styles.highlight}>
                  {formatCurrency(resultado.valorFinal)}
                </strong>
              </div>
            </div>

            <div className={styles.resultadoDetalhes}>
              <p>
                Com um ganho mensal desejado de {formatCurrency(resultado.ganhoMensal)} trabalhando {resultado.diasTrabalhados} dias por mês com {resultado.horasDia} horas por dia, 
                o custo por hora é de {formatCurrency(resultado.custoPorHora)}.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MaoDeObra;
