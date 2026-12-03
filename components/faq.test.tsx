// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import FAQ from './faq';
import { dictionary } from '../lib/dictionary';

afterEach(() => {
  cleanup();
});

describe('FAQ component', () => {
  it('toggles accordion items and updates aria-expanded and inert state', () => {
    render(<FAQ lang="id" />);

    const firstQuestion = dictionary.id.faqList[0].question;
    const button = screen.getByRole('button', { name: firstQuestion });
    const answerId = button.getAttribute('aria-controls');
    expect(answerId).toBeTruthy();

    const answerPanel = document.getElementById(answerId!);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(answerPanel?.hasAttribute('inert')).toBe(true);

    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(answerPanel?.hasAttribute('inert')).toBe(false);

    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(answerPanel?.hasAttribute('inert')).toBe(true);
  });
});
