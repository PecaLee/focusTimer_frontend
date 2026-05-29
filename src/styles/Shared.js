import styled from 'styled-components';

export const Win95Panel = styled.div`
  background: var(--win-gray);
  border-top: 2px solid var(--win-white);
  border-left: 2px solid var(--win-white);
  border-right: 2px solid var(--win-black);
  border-bottom: 2px solid var(--win-black);
  box-shadow: inset -1px -1px 0px var(--win-dark-gray);
  padding: 2px;
`;

export const TitleBar = styled.div`
  background: var(--win-blue-grad);
  color: var(--win-white);
  padding: 4px 8px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
`;

export const TitleBarText = styled.span`
  letter-spacing: 1px;
`;

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: 4px 12px;
  font-family: inherit;
  font-size: 1.2rem;
  background: var(--win-gray);
  color: var(--win-black);
  
  border-top: 2px solid var(--win-white);
  border-left: 2px solid var(--win-white);
  border-right: 2px solid var(--win-black);
  border-bottom: 2px solid var(--win-black);
  box-shadow: inset -1px -1px 0px var(--win-dark-gray);
  
  cursor: pointer;
  text-decoration: none;
  
  /* Disable smooth transitions for the retro snappy feel */
  transition: none;

  &:active {
    border-top: 2px solid var(--win-black);
    border-left: 2px solid var(--win-black);
    border-right: 2px solid var(--win-white);
    border-bottom: 2px solid var(--win-white);
    box-shadow: inset 1px 1px 0px var(--win-dark-gray);
    padding: 5px 11px 3px 13px; /* shift text down-right slightly to simulate pressing */
  }

  ${props => props.$primary && `
    font-weight: bold;
  `}

  ${props => props.$danger && `
    color: red;
  `}
`;

export const InnerPanel = styled.div`
  background: var(--win-white);
  border-top: 2px solid var(--win-dark-gray);
  border-left: 2px solid var(--win-dark-gray);
  border-right: 2px solid var(--win-white);
  border-bottom: 2px solid var(--win-white);
  box-shadow: inset 1px 1px 0px var(--win-black), inset -1px -1px 0px var(--win-gray);
  padding: var(--spacing-sm);
`;
