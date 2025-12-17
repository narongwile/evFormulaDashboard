import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background: #0a0a0b;
    color: #ffffff;
    overflow-x: hidden;
    min-height: 100vh;
    
    /* Dark theme */
    --bg-primary: #0a0a0b;
    --bg-secondary: #161616;
    --bg-tertiary: #222222;
    --accent-teal: #00ffc7;
    --accent-cyan: #00d4ff;
    --accent-white: #ffffff;
    --warning-orange: #ff9500;
    --warning-red: #ff3b30;
    --border-light: rgba(255, 255, 255, 0.1);
    --border-medium: rgba(255, 255, 255, 0.2);
    --hud-blue: #00b7ff;
    --hud-blue-25: rgba(0, 183, 255, 0.25);
    --hud-blue-10: rgba(0, 183, 255, 0.1);
    
    /* F1 Brand colors from Mercedes-AMG */
    --mercedes-turquoise: #00ffc7;
    --mercedes-blue: #00d4ff;
    --mercedes-dark: #002626;
    --mercedes-grey: #5d5d5e;
    
    background: linear-gradient(135deg, var(--bg-primary) 0%, var(--mercedes-dark) 100%);
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.2;
  }

  h1 {
    font-size: 2rem;
  }

  h2 {
    font-size: 1.5rem;
  }

  button {
    border: none;
    outline: none;
    cursor: pointer;
    background: transparent;
    color: inherit;
    font-family: inherit;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  .dashboard {
    display: grid;
    grid-template-columns: 300px 1fr 300px;
    grid-template-rows: auto 1fr;
    gap: 1rem;
    padding: 1rem;
    min-height: 100vh;
    max-height: 100vh;
    overflow: hidden;
    
    @media (max-width: 1200px) {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto auto 1fr;
    }
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      grid-template-rows: auto auto auto 1fr;
      padding: 0.5rem;
      gap: 0.5rem;
    }
  }

  .component-card {
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-light);
    border-radius: 12px;
    padding: 1rem;
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      padding: 1px;
      background: linear-gradient(135deg, 
        rgba(0, 255, 199, 0.2) 0%,
        rgba(0, 212, 255, 0.2) 50%,
        rgba(0, 255, 199, 0.2) 100%);
      border-radius: inherit;
      mask: linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
      mask-composite: exclude;
    }
    
    &:hover {
      border-color: var(--accent-teal);
      transform: translateY(-1px);
      transition: transform 0.2s ease, border-color 0.2s ease;
    }
  }

  .metric-value {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--accent-teal);
  }

  .metric-label {
    font-size: 0.75rem;
    color: #999;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-top: 0.25rem;
    display: block;
  }

  .unit {
    font-size: 0.8rem;
    color: #aaa;
    margin-left: 0.25rem;
  }

  .status-ok {
    color: var(--accent-teal);
  }

  .status-warning {
    color: var(--warning-orange);
  }

  .status-critical {
    color: var(--warning-red);
  }

  .gauge-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .speed-display {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1;
    background: linear-gradient(135deg, var(--accent-teal) 0%, var(--accent-cyan) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 20px var(--accent-teal);
  }

  .chart-container {
    height: 200px;
    position: relative;
  }

  /* HUD styles */
  .hud-card {
    background: radial-gradient(1200px 400px at 20% -20%, var(--hud-blue-10), transparent),
                rgba(0,0,0,0.25);
  }

  .hud-bar {
    width: 20px;
    border: 1px solid var(--hud-blue-25);
    border-radius: 12px;
    background: rgba(255,255,255,0.05);
    overflow: hidden;
    position: relative;
  }

  .hud-bar-fill {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(180deg, var(--hud-blue), #0077ff);
    box-shadow: 0 0 12px var(--hud-blue);
  }

  .hud-bar-fill.hud-red {
    background: linear-gradient(180deg, #ff4d4d, #b80000);
    box-shadow: 0 0 12px #ff4d4d;
  }

  .hud-tick {
    height: 8px;
    width: 10px;
    border: 1px solid var(--hud-blue-25);
    border-radius: 2px;
    background: transparent;
  }

  .hud-tick.active {
    background: var(--hud-blue);
    box-shadow: 0 0 8px var(--hud-blue);
  }

  .hud-progress {
    position: relative;
    background: rgba(255,255,255,0.05);
    border: 1px solid var(--hud-blue-25);
    border-radius: 999px;
    overflow: hidden;
  }

  .hud-progress > div {
    height: 100%;
    background: linear-gradient(90deg, var(--hud-blue), #0077ff);
    box-shadow: 0 0 8px var(--hud-blue);
  }

  .hud-tyre {
    width: 28px;
    height: 28px;
    border: 2px dashed var(--hud-blue-25);
    border-radius: 50%;
    box-shadow: inset 0 0 8px var(--hud-blue-25);
  }

  .hud-flag {
    width: 12px;
    height: 12px;
    border: 1px solid var(--hud-blue-25);
    box-shadow: 0 0 6px var(--hud-blue-25);
  }

  .hud-flag.blue { background: #0094ff; }
  .hud-flag.yellow { background: #ffd000; }
  .hud-flag.green { background: #00ff66; }

  .responsive-text {
    font-size: clamp(0.75rem, 1.5vw, 1rem);
  }

  @media (orientation: landscape) and (max-height: 600px) {
    .dashboard {
      gap: 0.5rem;
      padding: 0.5rem;
    }
    
    .component-card {
      padding: 0.5rem;
    }
    
    .metric-value {
      font-size: 1rem;
    }
  }

  /* Scrollbars */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: var(--bg-secondary);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb {
    background: var(--accent-teal);
    border-radius: 3px;
    
    &:hover {
      background: var(--accent-cyan);
    }
  }
`
