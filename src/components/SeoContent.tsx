export default function SeoContent() {
  return (
    <section className="max-w-2xl mx-auto mt-16 mb-12 space-y-8">
      <h2 className="text-2xl font-bold text-text">
        How to Create a Strong Password
      </h2>

      <div className="space-y-6 text-text-muted leading-relaxed">
        <p>
          A strong password is your first line of defense against unauthorized
          access to your accounts. With data breaches becoming increasingly
          common, using a unique, complex password for every account is more
          important than ever.
        </p>

        <h3 className="text-lg font-semibold text-text">
          Tips for Strong Passwords
        </h3>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>
            <strong className="text-text">Use at least 16 characters.</strong>{' '}
            Longer passwords are exponentially harder to crack. Every additional
            character multiplies the number of possible combinations.
          </li>
          <li>
            <strong className="text-text">
              Mix character types.
            </strong>{' '}
            Combine uppercase letters, lowercase letters, numbers, and symbols
            for maximum entropy.
          </li>
          <li>
            <strong className="text-text">Avoid personal information.</strong>{' '}
            Never use names, birthdays, pet names, or common words. Attackers
            use dictionaries and social engineering to guess these.
          </li>
          <li>
            <strong className="text-text">
              Use a unique password for every account.
            </strong>{' '}
            If one password is compromised, all your other accounts remain safe.
          </li>
          <li>
            <strong className="text-text">
              Use a password manager.
            </strong>{' '}
            A password manager generates and stores complex passwords so you
            only need to remember one master password.
          </li>
        </ul>

        <h3 className="text-lg font-semibold text-text">
          What Makes a Password Weak?
        </h3>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Short passwords (fewer than 12 characters)</li>
          <li>Common words or phrases (&quot;password123&quot;, &quot;qwerty&quot;)</li>
          <li>Sequential numbers or letters (&quot;abc123&quot;, &quot;111111&quot;)</li>
          <li>Personal information (names, dates, addresses)</li>
          <li>Reusing the same password across multiple sites</li>
        </ul>

        <h3 className="text-lg font-semibold text-text">
          How PassGenPro Keeps You Secure
        </h3>
        <p>
          PassGenPro generates cryptographically secure random passwords using
          your browser&apos;s built-in <code className="text-primary-light bg-surface px-1.5 py-0.5 rounded text-sm">crypto.getRandomValues()</code> API.
          This means:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>
            <strong className="text-text">No data leaves your browser.</strong>{' '}
            Passwords are generated entirely on your device. Nothing is sent to
            any server.
          </li>
          <li>
            <strong className="text-text">
              Cryptographically secure randomness.
            </strong>{' '}
            We use the Web Crypto API, the same standard used by banks and
            security applications.
          </li>
          <li>
            <strong className="text-text">No tracking or storage.</strong>{' '}
            PassGenPro does not store, log, or track any generated passwords.
          </li>
        </ul>

        <h3 className="text-lg font-semibold text-text">
          Frequently Asked Questions
        </h3>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-text">
              Is this password generator safe to use?
            </h4>
            <p className="mt-1">
              Yes. All passwords are generated locally in your browser using
              cryptographically secure random number generation. No passwords are
              transmitted or stored anywhere.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text">
              How long should my password be?
            </h4>
            <p className="mt-1">
              We recommend at least 16 characters for most accounts. For
              high-security accounts (banking, email), consider 20 or more
              characters.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text">
              What are ambiguous characters?
            </h4>
            <p className="mt-1">
              Ambiguous characters like 0 (zero) and O (letter), or l
              (lowercase L) and 1 (one) can be confused when reading a password.
              Excluding them makes passwords easier to type manually.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text">
              Should I use a password manager?
            </h4>
            <p className="mt-1">
              Absolutely. A password manager lets you use a unique, strong
              password for every account without memorizing them. Popular options
              include Bitwarden, 1Password, and KeePass.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
