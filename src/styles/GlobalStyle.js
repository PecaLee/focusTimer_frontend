import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');

  :root {
    --win-teal: #008080;
    --win-gray: #c0c0c0;
    --win-white: #ffffff;
    --win-black: #000000;
    --win-dark-gray: #808080;
    --win-dark-blue: #000080;
    --win-blue-grad: linear-gradient(90deg, #000080, #1084d0);

    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'VT323', monospace;
    font-size: 1.2rem;
    background-color: var(--win-teal);
    color: var(--win-black);
    line-height: 1.2;
    min-height: 100vh;
    /* Disable anti-aliasing for more pixelated look if possible */
    -webkit-font-smoothing: none;
    overflow-x: hidden;
  }

  h1, h2, h3, h4 {
    font-weight: normal;
    color: var(--win-black);
  }

  h1 { font-size: 2.5rem; margin-bottom: var(--spacing-lg); }
  h2 { font-size: 2rem; margin-bottom: var(--spacing-md); }

  select, input {
    background: var(--win-white);
    border-top: 2px solid var(--win-dark-gray);
    border-left: 2px solid var(--win-dark-gray);
    border-right: 2px solid var(--win-white);
    border-bottom: 2px solid var(--win-white);
    color: var(--win-black);
    padding: var(--spacing-sm) var(--spacing-md);
    font-family: inherit;
    font-size: 1.2rem;
    outline: none;
    box-shadow: inset 1px 1px 0px var(--win-black), inset -1px -1px 0px var(--win-gray);
  }

  select {
    appearance: none;
    -webkit-appearance: none;
    /* Custom Win95 down arrow */
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10' fill='%23000000'%3e%3cpolygon points='1,3 9,3 5,8'/%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 10px;
    padding-right: 24px;
    cursor: pointer;
  }
  
  select:focus, input:focus {
    /* No glowing focus ring in Win95, maybe just black text highlight but we keep it simple */
  }

  ::-webkit-scrollbar { width: 16px; background: var(--win-gray); border-left: 1px solid var(--win-dark-gray); }
  ::-webkit-scrollbar-thumb { 
    background: var(--win-gray); 
    border-top: 2px solid var(--win-white);
    border-left: 2px solid var(--win-white);
    border-right: 2px solid var(--win-black);
    border-bottom: 2px solid var(--win-black);
    box-shadow: inset -1px -1px 0px var(--win-dark-gray);
  }
  ::-webkit-scrollbar-button {
    display: block;
    height: 16px;
    background: var(--win-gray);
    border-top: 2px solid var(--win-white);
    border-left: 2px solid var(--win-white);
    border-right: 2px solid var(--win-black);
    border-bottom: 2px solid var(--win-black);
    box-shadow: inset -1px -1px 0px var(--win-dark-gray);
  }
`;
