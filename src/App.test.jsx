import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('рендерит заголовок', () => {
    render(<App />);
    expect(screen.getByText('Генератор градиентов')).toBeTruthy();
  });

  it('показывает начальный CSS-градиент', () => {
    render(<App />);
    const cssElement = screen.getByTestId('gradient-css');
    expect(cssElement.textContent).toContain('linear-gradient(135deg, #ff6b6b, #4ecdc4)');
  });

  it('меняет градиент после нажатия на кнопку', () => {
    render(<App />);
    const initialCss = screen.getByTestId('gradient-css').textContent;
    
    const button = screen.getByRole('button', { name: /Новый градиент/i });
    fireEvent.click(button);
    
    const newCss = screen.getByTestId('gradient-css').textContent;
    expect(newCss).not.toBe(initialCss);
  });
});