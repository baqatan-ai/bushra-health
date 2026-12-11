export interface LintViolation {
  file: string;
  line: number;
  token: string;
}

export function createTailwindValidator(): Promise<{
  validateTokens: (tokens: string[]) => string[];
}>;

export function runLint(): Promise<LintViolation[]>;
