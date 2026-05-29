import { Link, useLocation } from 'react-router-dom';
import { Timer, LayoutDashboard, History } from 'lucide-react';
import styled from 'styled-components';
import { Win95Panel } from '../styles/Shared';

const NavContainer = styled(Win95Panel)`
  margin: 2rem auto;
  max-width: 600px;
  padding: 4px;
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 4px 12px;
  text-decoration: none;
  color: var(--win-black);
  
  border-top: 2px solid ${props => props.$active ? 'var(--win-black)' : 'var(--win-white)'};
  border-left: 2px solid ${props => props.$active ? 'var(--win-black)' : 'var(--win-white)'};
  border-right: 2px solid ${props => props.$active ? 'var(--win-white)' : 'var(--win-black)'};
  border-bottom: 2px solid ${props => props.$active ? 'var(--win-white)' : 'var(--win-black)'};
  box-shadow: ${props => props.$active ? 'inset 1px 1px 0px var(--win-dark-gray)' : 'inset -1px -1px 0px var(--win-dark-gray)'};
  
  background: ${props => props.$active ? 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyIiBoZWlnaHQ9IjIiPjxyZWN0IHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGZpbGw9IiNjMGMwYzAiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjZmZmIi8+PC9zdmc+")' : 'var(--win-gray)'};
  
  &:active {
    border-top: 2px solid var(--win-black);
    border-left: 2px solid var(--win-black);
    border-right: 2px solid var(--win-white);
    border-bottom: 2px solid var(--win-white);
    box-shadow: inset 1px 1px 0px var(--win-dark-gray);
  }
`;

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Timer', icon: Timer },
    { path: '/history', label: 'History', icon: History },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <NavContainer as="nav">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <NavLink key={item.path} to={item.path} $active={isActive}>
            <Icon size={18} strokeWidth={isActive ? 3 : 2} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </NavContainer>
  );
}
