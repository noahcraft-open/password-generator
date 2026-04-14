const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
} as const;

const AMBIGUOUS_CHARS = /[0OlI1]/g;

export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export type StrengthLevel = 'Weak' | 'Fair' | 'Strong' | 'Very Strong';

export interface StrengthInfo {
  level: StrengthLevel;
  score: number; // 0-100
  color: string;
}

export function generatePassword(options: PasswordOptions): string {
  let charset = '';
  if (options.uppercase) charset += CHAR_SETS.uppercase;
  if (options.lowercase) charset += CHAR_SETS.lowercase;
  if (options.numbers) charset += CHAR_SETS.numbers;
  if (options.symbols) charset += CHAR_SETS.symbols;

  if (charset.length === 0) {
    charset = CHAR_SETS.lowercase;
  }

  if (options.excludeAmbiguous) {
    charset = charset.replace(AMBIGUOUS_CHARS, '');
  }

  const array = new Uint32Array(options.length);
  crypto.getRandomValues(array);

  let password = '';
  for (let i = 0; i < options.length; i++) {
    password += charset[array[i] % charset.length];
  }

  return password;
}

export function evaluateStrength(
  password: string,
  options: PasswordOptions
): StrengthInfo {
  let score = 0;

  // Length contribution (up to 40 points)
  if (password.length >= 8) score += 10;
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;
  if (password.length >= 24) score += 10;

  // Character variety (up to 40 points)
  const activeTypes = [
    options.uppercase,
    options.lowercase,
    options.numbers,
    options.symbols,
  ].filter(Boolean).length;
  score += activeTypes * 10;

  // Bonus for longer passwords (up to 20 points)
  score += Math.min(20, Math.floor(password.length / 4) * 2);

  score = Math.min(100, score);

  if (score < 30) {
    return { level: 'Weak', score, color: 'var(--color-strength-weak)' };
  } else if (score < 55) {
    return { level: 'Fair', score, color: 'var(--color-strength-fair)' };
  } else if (score < 80) {
    return { level: 'Strong', score, color: 'var(--color-strength-strong)' };
  } else {
    return {
      level: 'Very Strong',
      score,
      color: 'var(--color-strength-very)',
    };
  }
}
