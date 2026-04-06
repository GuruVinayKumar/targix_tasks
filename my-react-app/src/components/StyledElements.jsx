import styled, { css, keyframes } from 'styled-components';

// Animation for critical states
const pulse = keyframes`
  0% { transform: scale(1); filter: brightness(1); }
  50% { transform: scale(1.02); filter: brightness(1.2); }
  100% { transform: scale(1); filter: brightness(1); }
`;

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  background-color: ${props => (props.mode === 'light' ? '#f0f4f8' : '#0f172a')};
  color: ${props => (props.mode === 'light' ? '#1e293b' : '#f8fafc')};
  font-family: 'Inter', sans-serif;
`;

// Complex UI: A "Liquid" progress bar
export const GlassCard = styled.div`
  background: ${props => (props.mode === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(30, 41, 59, 0.7)')};
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 3rem;
  border-radius: 30px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  width: 400px;
  text-align: center;
  color: ${props => (props.mode === 'light' ? '#1e293b' : '#f8fafc')};

  /* Dynamic Border Logic */
  ${props => props.warning > 80 && css`
    border: 2px solid #ef4444;
    animation: ${pulse} 2s infinite ease-in-out;
  `}
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 15px;
  background: #334155;
  border-radius: 10px;
  margin: 20px 0;
  overflow: hidden;

  &::before {
    content: '';
    display: block;
    height: 100%;
    width: ${props => props.width}%;
    transition: width 0.4s ease, background-color 0.4s ease;
    
    /* Dynamic color mapping */
    background: ${props => {
      if (props.width < 40) return '#22c55e';
      if (props.width < 80) return '#eab308';
      return '#ef4444';
    }};
  }
`;

export const ActionButton = styled.button`
  margin: 10px;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  background: ${props => props.primary ? '#3b82f6' : '#64748b'};
  color: white;
  transition: transform 0.2s;

  &:hover { transform: translateY(-2px); opacity: 0.9; }
  &:active { transform: scale(0.95); }
`;