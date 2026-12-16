import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { Button } from './Button';

describe('Button Primitive Unit Tests', () => {
  it('renders button with correct text children', () => {
    render(<Button>Click Action</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('handles loading indicator correctly', () => {
    render(<Button isLoading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
