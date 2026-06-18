#!/usr/bin/env node
import { readFileSync } from 'fs';

const { tool_name, tool_input } = JSON.parse(readFileSync(0, 'utf-8'));

let filePath, contentToCheck;

if (tool_name === 'Write') {
  filePath = tool_input.file_path;
  contentToCheck = tool_input.content ?? '';
} else if (tool_name === 'Edit') {
  filePath = tool_input.file_path;
  contentToCheck = tool_input.new_string ?? '';
} else if (tool_name === 'MultiEdit') {
  filePath = tool_input.file_path;
  contentToCheck = (tool_input.edits ?? []).map((e) => e.new_string ?? '').join('\n');
} else {
  process.exit(0);
}

if (!filePath || !/\.(tsx?|jsx?|css)$/.test(filePath)) process.exit(0);

// design-tokens.css and src/tokens/ are the SSOT for raw values — exempt
if (
  filePath.includes('design-tokens.css') ||
  filePath.endsWith('.tokens.css') ||
  filePath.includes('/tokens/') ||
  filePath.includes('\\tokens\\')
) process.exit(0);

const PATTERNS = [
  { re: /#[0-9a-fA-F]{3,8}\b/, label: 'raw hex color' },
  { re: /\brgb\s*\(/,           label: 'rgb()' },
  { re: /\brgba\s*\(/,          label: 'rgba()' },
  { re: /\bhsl\s*\(/,           label: 'hsl()' },
  { re: /\[\d+(\.\d+)?(px|rem|em)\]/, label: 'arbitrary Tailwind 크기' },
  { re: /\[#[0-9a-fA-F]{3,8}\]/, label: 'arbitrary Tailwind 색상' },
];

const violations = [];
for (const [i, line] of contentToCheck.split('\n').entries()) {
  if (/token-exempt\s*:/.test(line)) continue;
  for (const { re, label } of PATTERNS) {
    if (re.test(line)) {
      violations.push(`  줄 ${i + 1} [${label}]: ${line.trim()}`);
      break;
    }
  }
}

if (violations.length > 0) {
  process.stdout.write(
    `[check-hardcode] 하드코딩 차단 — src/tokens 토큰을 사용하세요.\n\n위반:\n${violations.join('\n')}\n\n예외 처리: 줄 끝에 /* token-exempt: <사유> */ 추가\n`,
  );
  process.exit(2);
}

process.exit(0);
