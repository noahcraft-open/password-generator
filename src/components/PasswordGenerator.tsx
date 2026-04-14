'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  generatePassword,
  evaluateStrength,
  type PasswordOptions,
  type StrengthInfo,
} from '@/lib/password';

const DEFAULT_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  );
}

export default function PasswordGenerator() {
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [strength, setStrength] = useState<StrengthInfo | null>(null);
  const [count, setCount] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generate = useCallback(() => {
    const newPasswords = Array.from({ length: count }, () =>
      generatePassword(options)
    );
    setPasswords(newPasswords);
    if (newPasswords.length > 0) {
      setStrength(evaluateStrength(newPasswords[0], options));
    }
    setCopiedIndex(null);
  }, [options, count]);

  useEffect(() => {
    generate();
  }, [generate]);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  const updateOption = <K extends keyof PasswordOptions>(
    key: K,
    value: PasswordOptions[K]
  ) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const toggleOptions: { key: keyof PasswordOptions; label: string; desc: string }[] = [
    { key: 'uppercase', label: 'A-Z', desc: 'Uppercase letters' },
    { key: 'lowercase', label: 'a-z', desc: 'Lowercase letters' },
    { key: 'numbers', label: '0-9', desc: 'Numbers' },
    { key: 'symbols', label: '!@#', desc: 'Symbols' },
    { key: 'excludeAmbiguous', label: 'Exclude ambiguous', desc: '0, O, l, 1, I' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Main password display */}
      <div className="bg-surface-alt rounded-xl p-6 mb-6 border border-border">
        {passwords.map((pw, i) => (
          <div
            key={`${pw}-${i}`}
            className={`flex items-center gap-3 ${i > 0 ? 'mt-3 pt-3 border-t border-border' : ''} fade-in`}
          >
            <code
              className={`flex-1 text-lg md:text-xl font-mono break-all select-all ${
                copiedIndex === i ? 'copy-flash' : ''
              }`}
              style={{ wordBreak: 'break-all' }}
            >
              {pw}
            </code>
            <button
              onClick={() => copyToClipboard(pw, i)}
              className="shrink-0 p-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-colors"
              title="Copy to clipboard"
              aria-label="Copy password to clipboard"
            >
              {copiedIndex === i ? (
                <span className="text-green-400"><CheckIcon /></span>
              ) : (
                <span className="text-text-muted"><CopyIcon /></span>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Strength indicator */}
      {strength && passwords.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-text-muted">Password Strength</span>
            <span
              className="text-sm font-semibold"
              style={{ color: strength.color }}
            >
              {strength.level}
            </span>
          </div>
          <div className="w-full h-2 bg-border rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${strength.score}%`,
                backgroundColor: strength.color,
              }}
            />
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="bg-surface-alt rounded-xl p-6 border border-border space-y-6">
        {/* Length slider */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label htmlFor="length" className="text-sm font-medium">
              Password Length
            </label>
            <span className="text-sm font-mono bg-surface px-3 py-1 rounded-lg border border-border">
              {options.length}
            </span>
          </div>
          <input
            id="length"
            type="range"
            min={8}
            max={128}
            value={options.length}
            onChange={(e) => updateOption('length', Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-text-muted mt-1">
            <span>8</span>
            <span>128</span>
          </div>
        </div>

        {/* Toggle options */}
        <div className="space-y-3">
          <span className="text-sm font-medium">Character Types</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {toggleOptions.map((opt) => {
              const isActive = options[opt.key] as boolean;
              return (
                <button
                  key={opt.key}
                  onClick={() => updateOption(opt.key, !isActive as never)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors text-left ${
                    isActive
                      ? 'border-primary bg-primary/10 text-text'
                      : 'border-border bg-surface text-text-muted hover:bg-surface-hover'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? 'bg-primary' : 'bg-border'
                    }`}
                  >
                    {isActive && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{opt.label}</div>
                    <div className="text-xs text-text-muted">{opt.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Count selector */}
        <div>
          <span className="text-sm font-medium">Generate Multiple</span>
          <div className="flex gap-2 mt-2">
            {[1, 5, 10].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  count === n
                    ? 'border-primary bg-primary/10 text-primary-light'
                    : 'border-border bg-surface text-text-muted hover:bg-surface-hover'
                }`}
              >
                {n} {n === 1 ? 'password' : 'passwords'}
              </button>
            ))}
          </div>
        </div>

        {/* Generate button */}
        <button
          onClick={generate}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-xl transition-colors text-lg"
        >
          <RefreshIcon />
          Generate {count > 1 ? 'Passwords' : 'Password'}
        </button>
      </div>
    </div>
  );
}
