import { describe, expect, it } from 'vitest';
import { createTailwindValidator, runLint } from '../../scripts/lint-tailwind.mjs';

describe('Tailwind v4 Class Linter', () => {
  it('flags invented Tailwind classes and accepts valid utilities', async () => {
    const validator = await createTailwindValidator();
    const invalid = validator.validateTokens([
      'bg-white',
      'text-brand-500',
      'ms-4',
      'tabular-nums',
      'text-slate-850',
      'text-3.5xl',
      'border-slate-150',
    ]);
    expect(invalid).toEqual(['text-slate-850', 'text-3.5xl', 'border-slate-150']);
  });

  it('passes with 0 unknown classes across the project source', async () => {
    const violations = await runLint();
    expect(violations).toEqual([]);
  });
});
