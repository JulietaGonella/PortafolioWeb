import { render, screen } from '@testing-library/react';
import App from './App';

test('muestra el nombre y las secciones principales', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Julieta Gonella/i);
  expect(screen.getByRole('heading', { name: /proyectos/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /contacto/i })).toBeInTheDocument();
});
