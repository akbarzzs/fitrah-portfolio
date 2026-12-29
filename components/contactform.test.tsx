// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ContactForm from './contactform';
import { dictionary } from '../lib/dictionary';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('ContactForm component', () => {
  it('submits form data and displays success status', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm lang="id" />);

    fireEvent.change(screen.getByLabelText(dictionary.id.contactForm.name), {
      target: { value: 'Budi' },
    });
    fireEvent.change(screen.getByLabelText(dictionary.id.contactForm.email), {
      target: { value: 'budi@example.com' },
    });
    fireEvent.change(screen.getByLabelText(dictionary.id.contactForm.message), {
      target: { value: 'Ingin konsultasi SOP.' },
    });

    fireEvent.click(screen.getByRole('button', { name: dictionary.id.contactForm.submit }));

    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain(dictionary.id.contactForm.successTitle);
    });
    expect(fetchMock).toHaveBeenCalledWith(
      '/contact.html',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('displays error alert when submission fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

    render(<ContactForm lang="en" />);

    fireEvent.change(screen.getByLabelText(dictionary.en.contactForm.name), {
      target: { value: 'Jane' },
    });
    fireEvent.change(screen.getByLabelText(dictionary.en.contactForm.email), {
      target: { value: 'jane@example.com' },
    });
    fireEvent.change(screen.getByLabelText(dictionary.en.contactForm.message), {
      target: { value: 'Need SOP consulting.' },
    });

    fireEvent.click(screen.getByRole('button', { name: dictionary.en.contactForm.submit }));

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toContain(dictionary.en.contactForm.error);
    });
  });
});
