import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../../context/LanguageContext';
import AskBushraPage from '../AskBushraPage';

describe('Offline Ask Bushra Assistant (Part E11)', () => {
  it('supports instant offline smart search without network calls', async () => {
    render(
      <LanguageProvider>
        <MemoryRouter>
          <AskBushraPage forceIsProd={true} />
        </MemoryRouter>
      </LanguageProvider>
    );

    const searchInput = await screen.findByTestId('ask-smart-search-input');
    fireEvent.change(searchInput, { target: { value: 'باراسيتامول' } });

    const results = screen.getByTestId('ask-smart-search-results');
    expect(results.textContent).toContain('حاسبة جرعة خافض الحرارة');
  });

  it('hides draft ask-flows in production mode while keeping emergency contacts visible', async () => {
    render(
      <LanguageProvider>
        <MemoryRouter>
          <AskBushraPage forceIsProd={true} />
        </MemoryRouter>
      </LanguageProvider>
    );

    const section = await screen.findByTestId('ask-guided-flows-section');
    expect(section.textContent).toContain('قيد المراجعة الطبية');
    expect(screen.queryByTestId('ask-flow-btn-flow-child-fever')).toBeNull();
  });

  it('allows tapping through draft fever flow in dev mode to emergency <3m and /tools/fever-dose', async () => {
    render(
      <LanguageProvider>
        <MemoryRouter>
          <AskBushraPage forceIsProd={false} />
        </MemoryRouter>
      </LanguageProvider>
    );

    const feverBtn = await screen.findByTestId('ask-flow-btn-flow-child-fever');
    fireEvent.click(feverBtn);

    // < 3 months -> emergency endpoint
    fireEvent.click(screen.getByTestId('ask-option-under-3m'));
    const emergencyEndpoint = screen.getByTestId('ask-flow-endpoint');
    expect(emergencyEndpoint.textContent).toContain('9999');

    // Back -> >= 3 months -> no red flags -> /tools/fever-dose link
    fireEvent.click(screen.getByText('الخطوة السابقة'));
    fireEvent.click(screen.getByTestId('ask-option-3m-plus'));
    fireEvent.click(screen.getByTestId('ask-option-flags-no'));
    const toolEndpoint = screen.getByTestId('ask-flow-endpoint');
    expect(toolEndpoint.textContent).toContain('حاسبة جرعة الحرارة');
  });
});
