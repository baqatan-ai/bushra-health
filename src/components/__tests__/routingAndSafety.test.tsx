import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../context/LanguageContext';
import FeverDoseCalculatorPage from '../tools/FeverDoseCalculatorPage';
import GrowthChartPage from '../tools/GrowthChartPage';

function renderWithProviders(initialPath: string) {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/tools/fever-dose" element={<FeverDoseCalculatorPage />} />
          <Route path="/tools/growth" element={<GrowthChartPage />} />
        </Routes>
      </MemoryRouter>
    </LanguageProvider>
  );
}

describe('Clinical Safety UI Integration', () => {
  it('blocks dosing under 3 months and computes 6 ml for 10 kg when bottle is confirmed', async () => {
    renderWithProviders('/tools/fever-dose');

    const ageInput = await screen.findByTestId('fever-age-input');
    const weightInput = screen.getByTestId('fever-weight-input');

    // Under 3 months -> urgent block
    fireEvent.change(ageInput, { target: { value: '2' } });
    expect(screen.getByTestId('urgent-under-3m-alert')).toBeTruthy();

    // 12 months, 10 kg, 120 mg/5 ml confirmed -> 6 ml
    fireEvent.change(ageInput, { target: { value: '12' } });
    fireEvent.change(weightInput, { target: { value: '10' } });
    fireEvent.click(screen.getByTestId('bottle-confirm-checkbox'));

    const output = screen.getByTestId('dose-ml-output');
    expect(output.textContent).toContain('6');

    // Switch to Ibuprofen 100 mg/5 ml -> requires re-confirmation -> 2.5 – 5 ml range
    fireEvent.click(screen.getByTestId('product-ibuprofen-100-5'));
    fireEvent.click(screen.getByTestId('bottle-confirm-checkbox'));
    const ibuOutput = screen.getByTestId('dose-ml-output');
    expect(ibuOutput.textContent).toContain('2.5');
    expect(ibuOutput.textContent).toContain('5');
  });

  it('plots a 24-month boy at 87.8 cm recumbent length near 50% on WHO growth standards', async () => {
    renderWithProviders('/tools/growth');

    const pct = await screen.findByTestId('growth-percentile-output');
    const num = Number((pct.textContent ?? '').replace('%', '').trim());
    expect(num).toBeGreaterThanOrEqual(49);
    expect(num).toBeLessThanOrEqual(51);
  });
});
