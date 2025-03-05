import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { describe, expect, it } from 'vitest';

describe('App', () => {
  it('renders abstract syntax tree', () => {
    render(<App />);
    const linkElement = screen.getByText(/abstract syntax tree/i);
    expect(linkElement);
  });
});
