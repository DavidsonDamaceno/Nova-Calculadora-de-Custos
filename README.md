# 🧮 Calculadora de Custos

Uma calculadora de custos moderna, responsiva e intuitiva construída com React e JavaScript. Com tema escuro elegante e interface amigável para desktop e mobile.

## ✨ Funcionalidades

### 1. **Custo de Produtos Fracionado** 📦
Calcule o custo de frações de produtos a partir do preço total.
- Selecione a unidade de medida (kg, g, l, ml, un)
- Informe a quantidade fracionada desejada
- Informe a quantidade total do produto
- Informe o valor total do produto
- Receba o custo da fração

### 2. **Custo de Mão de Obra** 👷
Calcule o custo de mão de obra por hora e o valor final do produto.
- Informe o ganho mensal desejado
- Informe os dias e horas trabalhadas
- Informe o valor do produto
- Receba o custo de mão de obra e o valor final do produto

### 3. **Lucro sobre Valor de Venda** 💰
Calcule o preço final de venda com margem de lucro.
- Informe o valor do produto/custo
- Informe a porcentagem de lucro desejada
- Receba o valor do lucro e o preço final de venda

### 4. **Lucro e Despesas** 📊
Analise o faturamento mensal deduzindo despesas.
- Informe o faturamento total mensal
- Informe as despesas totais
- Receba o lucro líquido em Real (BR) e porcentagem

## 🚀 Como Usar

### Pré-requisitos
- Node.js (v16 ou superior)
- npm ou yarn

### Instalação

1. **Abra o terminal** na pasta do projeto

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```

4. **Abra no navegador**
   - O navegador abrirá automaticamente em `http://localhost:3000`
   - Se não abrir, acesse manualmente o endereço acima

### Build para Produção
```bash
npm run build
```

## 🎨 Design e Layout

- **Tema Escuro**: Agradável aos olhos, moderno e profissional
- **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Interface Intuitiva**: Menu principal com 4 opções bem definidas
- **Visual Atraente**: Gradientes, cores personalizadas e animações suaves
- **Boa Contraste**: Excelente legibilidade em qualquer dispositivo

## 💱 Moeda Local

Todos os valores são formatados em **Real Brasileiro (R$)** usando o padrão:
- Separador decimal: `,` (vírgula)
- Separador de milhar: `.` (ponto)
- Exemplo: R$ 1.234,56

## ✅ Tratamento de Erros

A calculadora inclui validação completa de entradas:
- ❌ Valores negativos são rejeitados
- ❌ Campos vazios são detectados
- ❌ Valores inválidos mostram mensagens de erro claras
- ✓ Feedback visual instant quando há erros
- ✓ Possibilidade de limpar o formulário a qualquer momento

## 📱 Responsividade

### Desktop
Experiência completa com todos os recursos visíveis

### Tablet
Layout adaptado para telas medianas, mantendo funcionalidade

### Mobile
- Interface otimizada para toque
- Textos legíveis
- Botões com tamanho adequado
- Sem scroll horizontal desnecessário

## 🛠️ Tecnologias Utilizadas

- **React 18**: Biblioteca para construção de interfaces
- **Vite**: Ferramenta de build rápida
- **CSS Modules**: Estilos encapsulados por componente
- **JavaScript ES6+**: Lógica moderna e eficiente
- **Intl API**: Formatação de moeda local

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Menu.jsx
│   ├── Menu.module.css
│   ├── Header.jsx
│   ├── Header.module.css
│   ├── Fracionado.jsx
│   ├── Fracionado.module.css
│   ├── MaoDeObra.jsx
│   ├── MaoDeObra.module.css
│   ├── Lucro.jsx
│   ├── Lucro.module.css
│   ├── LucroDespesas.jsx
│   └── LucroDespesas.module.css
├── utils/
│   └── formatters.js
├── styles/
│   └── global.js
├── App.jsx
├── App.css
└── main.jsx

```

## 🎯 Características Principais

✨ Interface moderna e intuitiva
🎨 Tema escuro elegante com bom contraste
📱 100% responsivo para todos os dispositivos
✅ Validação completa de entradas
💱 Formatação automática em Real BR
⚡ Rápido e eficiente
🎭 Animações suaves e feedback visual
📊 Cálculos precisos e confiáveis

## 📞 Suporte

Se encontrar algum problema ou tiver sugestões, entre em contato ou abra uma issue no repositório.

## 📄 Licença

Este projeto é de código aberto e disponível sob a licença MIT.

---

**Desenvolvido com ❤️ para o DevClub**
