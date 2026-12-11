import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
import { __unstable__loadDesignSystem } from 'tailwindcss';

const ROOT = path.resolve(import.meta.dirname, '..');
const INDEX_CSS_PATH = path.join(ROOT, 'src', 'index.css');

/**
 * Collect custom class selectors defined in src/index.css so the linter
 * allows legitimate local utilities alongside Tailwind v4 classes.
 */
export function extractCustomCssClasses(cssText) {
  const custom = new Set();
  const stripped = cssText
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/@theme\s*\{[\s\S]*?\}/g, '')
    .replace(/@font-face\s*\{[\s\S]*?\}/g, '');

  const selectorRe = /\.((?:\\.|[a-zA-Z0-9_-])+)/g;
  let match;
  while ((match = selectorRe.exec(stripped)) !== null) {
    const raw = match[1].replace(/\\/g, '');
    // Skip decimal numbers inside CSS values like 0.5rem or .5
    if (/^\d/.test(raw)) continue;
    custom.add(raw);
  }
  return custom;
}

const TAILWIND_MARKER_CLASSES = new Set(['peer', 'group']);

export async function createTailwindValidator() {
  const cssContent = fs.readFileSync(INDEX_CSS_PATH, 'utf8');
  const customClasses = extractCustomCssClasses(cssContent);

  const designSystem = await __unstable__loadDesignSystem(cssContent, {
    loadStylesheet: async (id) => {
      if (id === 'tailwindcss') {
        const twPath = path.join(ROOT, 'node_modules', 'tailwindcss', 'index.css');
        return {
          path: twPath,
          base: path.dirname(twPath),
          content: fs.readFileSync(twPath, 'utf8'),
        };
      }
      throw new Error(`Unexpected CSS import in lint-tailwind: ${id}`);
    },
  });

  return {
    validateTokens(tokens) {
      const unique = [...new Set(tokens.filter(Boolean))];
      if (unique.length === 0) return [];
      const cssResults = designSystem.candidatesToCss(unique);
      const invalid = [];
      for (let i = 0; i < unique.length; i++) {
        const token = unique[i];
        if (
          cssResults[i] === null &&
          !customClasses.has(token) &&
          !TAILWIND_MARKER_CLASSES.has(token)
        ) {
          invalid.push(token);
        }
      }
      return invalid;
    },
  };
}

function splitClassTokens(str) {
  return str
    .split(/\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.includes('${'));
}

function collectClassStringsFromExpr(expr, sourceFile, results) {
  if (!expr) return;
  if (ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr)) {
    const { line } = sourceFile.getLineAndCharacterOfPosition(expr.getStart(sourceFile));
    for (const token of splitClassTokens(expr.text)) {
      results.push({ token, line: line + 1 });
    }
    return;
  }
  if (ts.isTemplateExpression(expr)) {
    const headPos = sourceFile.getLineAndCharacterOfPosition(expr.head.getStart(sourceFile));
    const headText = expr.head.text.trim();
    // Only take complete tokens not adjacent to ${...} splices
    const headParts = expr.head.text.split(/\s+/);
    const endsWithSpace = /\s$/.test(expr.head.text);
    const validHead = endsWithSpace ? headParts : headParts.slice(0, -1);
    for (const token of validHead.filter(Boolean)) {
      results.push({ token, line: headPos.line + 1 });
    }
    for (const span of expr.templateSpans) {
      collectClassStringsFromExpr(span.expression, sourceFile, results);
      const spanPos = sourceFile.getLineAndCharacterOfPosition(span.literal.getStart(sourceFile));
      const startsWithSpace = /^\s/.test(span.literal.text);
      const endsSpanWithSpace = /\s$/.test(span.literal.text) || ts.isTemplateTail(span.literal);
      const parts = span.literal.text.split(/\s+/);
      let sliceStart = startsWithSpace ? 0 : 1;
      let sliceEnd = endsSpanWithSpace ? parts.length : parts.length - 1;
      if (sliceEnd > sliceStart) {
        for (const token of parts.slice(sliceStart, sliceEnd).filter(Boolean)) {
          results.push({ token, line: spanPos.line + 1 });
        }
      }
    }
    void headText;
    return;
  }
  if (ts.isConditionalExpression(expr)) {
    collectClassStringsFromExpr(expr.whenTrue, sourceFile, results);
    collectClassStringsFromExpr(expr.whenFalse, sourceFile, results);
    return;
  }
  if (ts.isBinaryExpression(expr)) {
    if (
      expr.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken ||
      expr.operatorToken.kind === ts.SyntaxKind.BarBarToken ||
      expr.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken
    ) {
      collectClassStringsFromExpr(expr.right, sourceFile, results);
    } else if (expr.operatorToken.kind === ts.SyntaxKind.PlusToken) {
      collectClassStringsFromExpr(expr.left, sourceFile, results);
      collectClassStringsFromExpr(expr.right, sourceFile, results);
    }
    return;
  }
  if (ts.isParenthesizedExpression(expr)) {
    collectClassStringsFromExpr(expr.expression, sourceFile, results);
    return;
  }
  if (ts.isCallExpression(expr)) {
    for (const arg of expr.arguments) {
      collectClassStringsFromExpr(arg, sourceFile, results);
    }
  }
}

const STYLE_PROPERTY_NAMES = new Set([
  'className',
  'badgeBg',
  'iconBg',
  'hoverBorder',
  'btnBg',
  'colorClass',
  'bg',
  'text',
  'border',
  'lightBg',
  'badgeText',
  'accent',
]);

export function extractTokensFromSourceFile(filePath, content) {
  const results = [];
  if (filePath.endsWith('.html')) {
    const classAttrRe = /\bclass="([^"]*)"/g;
    let m;
    while ((m = classAttrRe.exec(content)) !== null) {
      const line = content.slice(0, m.index).split('\n').length;
      for (const token of splitClassTokens(m[1])) {
        results.push({ token, line });
      }
    }
    return results;
  }

  const kind = filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(filePath, content, ts.ScriptTarget.ES2022, true, kind);

  function visit(node) {
    if (ts.isJsxAttribute(node) && node.name.text === 'className' && node.initializer) {
      if (ts.isStringLiteral(node.initializer)) {
        const { line } = sourceFile.getLineAndCharacterOfPosition(node.initializer.getStart(sourceFile));
        for (const token of splitClassTokens(node.initializer.text)) {
          results.push({ token, line: line + 1 });
        }
      } else if (ts.isJsxExpression(node.initializer) && node.initializer.expression) {
        collectClassStringsFromExpr(node.initializer.expression, sourceFile, results);
      }
    } else if (
      ts.isPropertyAssignment(node) &&
      ts.isIdentifier(node.name) &&
      STYLE_PROPERTY_NAMES.has(node.name.text)
    ) {
      collectClassStringsFromExpr(node.initializer, sourceFile, results);
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return results;
}

function listFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      listFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

export async function runLint() {
  const validator = await createTailwindValidator();
  const files = [
    path.join(ROOT, 'index.html'),
    ...listFiles(path.join(ROOT, 'src'), ['.ts', '.tsx']),
  ];

  const violations = [];
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const extracted = extractTokensFromSourceFile(file, content);
    const invalidSet = new Set(validator.validateTokens(extracted.map((e) => e.token)));
    for (const item of extracted) {
      if (invalidSet.has(item.token)) {
        violations.push({
          file: path.relative(ROOT, file),
          line: item.line,
          token: item.token,
        });
      }
    }
  }

  return violations;
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (isCli) {
  const violations = await runLint();
  if (violations.length > 0) {
    console.error(`Tailwind CSS lint failed: ${violations.length} unknown class(es) found:\n`);
    for (const v of violations) {
      console.error(`  ${v.file}:${v.line} -> Unknown Tailwind class "${v.token}"`);
    }
    process.exit(1);
  }
  console.log('Tailwind CSS lint passed: 0 unknown classes.');
}
