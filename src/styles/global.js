export const globalStyles = `
  :root {
    --bg-primary: #0f0f0f;
    --bg-secondary: #1a1a1a;
    --bg-tertiary: #252525;
    --text-primary: #e0e0e0;
    --text-secondary: #a0a0a0;
    --accent: #4a9eff;
    --accent-dark: #2e7bb4;
    --success: #4caf50;
    --error: #f44336;
    --warning: #ff9800;
    --border: #333333;
    --transition: all 0.3s ease;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
    color: var(--text-primary);
    line-height: 1.6;
  }

  button {
    cursor: pointer;
    transition: var(--transition);
    border: none;
    font-family: inherit;
  }

  button:hover {
    transform: translateY(-2px);
  }

  input, select, textarea {
    font-family: inherit;
    color: var(--text-primary);
    background-color: var(--bg-tertiary);
    border: 1px solid var(--border);
    padding: 10px 12px;
    border-radius: 6px;
    transition: var(--transition);
  }

  input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(74, 158, 255, 0.1);
  }

  input::placeholder {
    color: var(--text-secondary);
  }
`;
