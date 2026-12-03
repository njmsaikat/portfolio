// Free browser tools at /tools/<slug>. Each tool's interactive part is a client
// component (components/tools/); everything here is rendered into the static
// HTML so the page is useful and indexable before any JavaScript runs.
// Keep claims grounded: no invented numbers, rates only from official pages.

export type ToolSlug =
  | "payment-gateway-fee-calculator-bangladesh"
  | "django-secret-key-generator"
  | "django-docker-compose-generator"
  | "jwt-decoder"
  | "cron-expression-explainer"
  | "unix-timestamp-converter"
  | "bijoy-to-unicode-converter";

export interface Tool {
  slug: ToolSlug; // URL: /tools/<slug> — never rename once published
  name: string; // card title and breadcrumb
  category: "Payments" | "Django" | "Developer" | "Bangla";
  summary: string; // card text on /tools
  metaTitle: string; // full <title>, ~60 chars
  metaDescription: string; // ~155 chars
  headline: string; // H1
  intro: string;
  sections: { heading: string; body: string[] }[];
  faqs: { question: string; answer: string }[];
  relatedPosts?: string[]; // slugs from content/blog
  relatedService?: string; // slug from data/services.ts
  applicationCategory: string; // schema.org
}

export const tools: Tool[] = [
  {
    slug: "payment-gateway-fee-calculator-bangladesh",
    name: "Payment gateway fee calculator",
    category: "Payments",
    summary: "What SSLCommerz and aamarPay take from a payment, what you receive, and what to charge to receive a set amount.",
    metaTitle: "Payment Gateway Fee Calculator Bangladesh: SSLCommerz, aamarPay",
    metaDescription:
      "Work out SSLCommerz and aamarPay fees on any amount in Bangladesh: the fee, what you receive, and what to charge to receive a set amount. Official published rates.",
    headline: "Payment gateway fee calculator for Bangladesh",
    intro:
      "Enter an amount and see what each gateway's published rate takes from it, for bKash and other mobile banking, Visa and Mastercard, or American Express. Switch to \"I want to receive\" to work out the price that covers the fee.",
    sections: [
      {
        heading: "Where the rates come from",
        body: [
          "Only from each gateway's own pricing page, read on 3 December 2026: SSLCommerz's Basic plan (2.5% per successful transaction, 3.5% for AMEX) and aamarPay's aamarGrowth, Easy Trx and aamarEducation plans (1.75% to 2.75% by plan and payment method). bKash, Nagad and shurjoPay don't publish their gateway rates, so they aren't in the calculator rather than being guessed.",
          "The one-time fees aren't included in the per-payment figures: SSLCommerz publishes a ৳25,500 setup fee, and aamarPay quotes its one-time fee on request. None of the pricing pages say whether VAT is included, so the VAT box lets you add it on the fee if your contract says so.",
        ],
      },
      {
        heading: "How the numbers are worked out",
        body: [
          "Fee = amount × rate (× (1 + VAT) if you enter VAT). You receive the amount minus the fee.",
          "To receive a set amount, the price is amount ÷ (1 − rate), rounded up to the next paisa, so after the fee you get at least what you asked for. Adding 2.5% on top of a price isn't enough, because the fee is also charged on the 2.5%.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does SSLCommerz charge on ৳1,000?",
        answer:
          "At its published 2.5% per successful transaction, ৳25 for a card or mobile banking payment, so you receive ৳975, before any VAT. An American Express payment at 3.5% costs ৳35.",
      },
      {
        question: "How do I pass the payment gateway fee on to the customer?",
        answer:
          "Divide the amount you want to receive by (1 − rate). For ৳1,000 at 2.5%, charge ৳1,025.65, not ৳1,025, because the fee is charged on the whole price. Check your gateway agreement before adding a surcharge.",
      },
      {
        question: "Why aren't bKash and Nagad in the calculator?",
        answer:
          "Paying through SSLCommerz or aamarPay with bKash or Nagad is included at those gateways' rates. Going direct to bKash or Nagad isn't included because neither publishes a payment gateway rate; it's set in the merchant agreement.",
      },
      {
        question: "Does the calculator include VAT?",
        answer:
          "Only if you enter it. The gateways' pricing pages don't say whether VAT is included or added, so ask your provider and enter the rate on the fee if it applies.",
      },
    ],
    relatedPosts: ["payment-gateway-charges-bangladesh", "sslcommerz-charges-setup", "aamarpay-charges-setup"],
    relatedService: "payment-gateway-integration-bangladesh",
    applicationCategory: "FinanceApplication",
  },
  {
    slug: "django-secret-key-generator",
    name: "Django secret key generator",
    category: "Django",
    summary: "A new SECRET_KEY made in your browser with the same characters as Django's own, or an .env-safe set.",
    metaTitle: "Django Secret Key Generator: secure SECRET_KEY in your browser",
    metaDescription:
      "Generate a new Django SECRET_KEY in your browser with a cryptographically secure random generator. Same format as Django's own, with an .env-safe option.",
    headline: "Django secret key generator",
    intro:
      "A new, random SECRET_KEY for your Django project, generated in your browser with the Web Crypto API. Nothing is sent to a server or stored, and a new key appears every time you load the page.",
    sections: [
      {
        heading: "How the key is made",
        body: [
          "By default it matches Django's get_random_secret_key(): 50 characters from a-z, 0-9 and !@#$%^&*(-_=+). The characters come from crypto.getRandomValues, with rejection sampling so every character is equally likely.",
          "The .env-safe option uses letters, digits, - and _ only. Django's set includes $ and #, which Docker Compose can read as a variable and some .env parsers as a comment, silently changing your key.",
        ],
      },
      {
        heading: "Using it",
        body: [
          "Keep the key out of your code: put it in an environment variable and read it in settings.py with SECRET_KEY = os.environ[\"DJANGO_SECRET_KEY\"]. Use a different key for each environment, and never commit it.",
          "You can also make one on your own machine with python -c \"from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())\".",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it safe to generate a Django secret key online?",
        answer:
          "This page generates the key in your browser with the Web Crypto API and never sends it anywhere; the static page contains no key. If your policy forbids web tools for secrets, use Django's get_random_secret_key() locally instead.",
      },
      {
        question: "What happens if I change SECRET_KEY?",
        answer:
          "Everything Django signed with the old key stops validating: users are logged out, password reset links and signed cookies become invalid. Django's SECRET_KEY_FALLBACKS setting lets you rotate a key without that.",
      },
      {
        question: "How long should a Django secret key be?",
        answer:
          "Django's check framework warns about keys shorter than 50 characters or with fewer than 5 unique characters. This generator makes 50 by default, up to 100.",
      },
    ],
    relatedPosts: ["django-postgres-docker-compose"],
    relatedService: "django-rest-api-development",
    applicationCategory: "DeveloperApplication",
  },
  {
    slug: "django-docker-compose-generator",
    name: "Django + PostgreSQL Docker Compose generator",
    category: "Django",
    summary: "docker-compose.yml, Dockerfile, .env and settings for Django and PostgreSQL, with the volume path right for your Postgres version.",
    metaTitle: "Django + PostgreSQL Docker Compose Generator",
    metaDescription:
      "Generate docker-compose.yml, Dockerfile, .env and settings.py for Django with PostgreSQL: a healthcheck, a named volume at the right path, optional Redis.",
    headline: "Django + PostgreSQL Docker Compose generator",
    intro:
      "Pick your Python and PostgreSQL versions and get a working docker-compose.yml, Dockerfile, .env.example, requirements.txt and the settings.py lines that read them. Copy the files into your project and run docker compose up.",
    sections: [
      {
        heading: "What the files get right",
        body: [
          "The database is kept in a named volume mounted at the path your PostgreSQL version uses: /var/lib/postgresql/data up to 17, /var/lib/postgresql from 18. A wrong path is still a valid mount, so data seems fine until docker compose down deletes it.",
          "Django waits for a healthcheck (pg_isready) rather than only depends_on, which controls start order but not whether the database is ready. Migrations run before the server starts, and every secret lives in .env, not in the compose file.",
        ],
      },
      {
        heading: "Development or Gunicorn",
        body: [
          "Development mounts your code into the container and runs runserver with DEBUG on, so changes reload. Gunicorn runs the code baked into the image with DEBUG off, the way a server should; add a reverse proxy and static file serving in front of it for production.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my Postgres data disappear after docker compose down?",
        answer:
          "Usually the volume is mounted at the wrong path, so the database writes to an anonymous volume that down removes. For postgres:17 and older the path is /var/lib/postgresql/data; for 18 and newer it's /var/lib/postgresql. Pin the major version.",
      },
      {
        question: "What should POSTGRES_HOST be in Docker Compose?",
        answer:
          "The database service's name, db in these files. Containers on the same Compose network reach each other by service name, not localhost.",
      },
      {
        question: "Is depends_on enough to make Django wait for Postgres?",
        answer:
          "No. depends_on only orders startup. These files add a pg_isready healthcheck and depends_on with condition: service_healthy, so Django starts once the database accepts connections.",
      },
    ],
    relatedPosts: ["django-postgres-docker-compose"],
    relatedService: "docker-devops-deployment",
    applicationCategory: "DeveloperApplication",
  },
  {
    slug: "jwt-decoder",
    name: "JWT decoder",
    category: "Developer",
    summary: "Read a JSON Web Token's header and payload, with expiry and issue times in plain dates. Decoded in your browser.",
    metaTitle: "JWT Decoder: decode JSON Web Tokens in your browser",
    metaDescription:
      "Decode a JWT's header and payload in your browser and see exp, iat and nbf as real dates, with whether the token has expired. Nothing is sent to a server.",
    headline: "JWT decoder",
    intro:
      "Paste a JSON Web Token to see its header and payload as formatted JSON, with exp, iat and nbf turned into dates and whether it has expired. It's decoded in your browser; the token isn't sent anywhere.",
    sections: [
      {
        heading: "What a JWT contains",
        body: [
          "A signed JWT is three base64url parts joined by dots: a header (the algorithm, like HS256 or RS256), a payload of claims (who it's for, when it expires, any custom data) and a signature.",
          "The header and payload are encoded, not encrypted: anyone with the token can read them, which is what this tool does. Don't put secrets in a JWT payload.",
        ],
      },
      {
        heading: "Decoding isn't verifying",
        body: [
          "Reading a token tells you what it claims, not whether it's genuine. Your server must verify the signature with the right key and algorithm, and check exp, nbf, iss and aud, before trusting it. This tool deliberately doesn't ask for your signing key.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a JWT be decoded without the secret?",
        answer:
          "Yes. The header and payload are only base64url-encoded, so anyone can read them. The secret or public key is needed to verify the signature, not to read the token. Encrypted tokens (JWE, five parts) are the exception.",
      },
      {
        question: "What do exp, iat and nbf mean?",
        answer:
          "They're times in seconds since 1 January 1970 UTC: exp is when the token expires, iat when it was issued, and nbf the time before which it must not be accepted. The decoder shows each as a date.",
      },
      {
        question: "Is it safe to paste a JWT here?",
        answer:
          "The token is decoded in your browser and not sent or stored. As a habit, though, don't paste live production tokens into any website; use an expired or test token.",
      },
    ],
    relatedService: "django-rest-api-development",
    applicationCategory: "DeveloperApplication",
  },
  {
    slug: "cron-expression-explainer",
    name: "Cron expression explainer",
    category: "Developer",
    summary: "Any crontab schedule in plain English, with the next run times in your time zone.",
    metaTitle: "Cron Expression Explainer: crontab in plain English + next runs",
    metaDescription:
      "Paste a cron expression and read it in plain English, with the next five run times. Supports ranges, steps, lists, month and day names, and @daily-style macros.",
    headline: "Cron expression explainer",
    intro:
      "Type a crontab schedule to read it in plain English and see when it will next run. It follows standard five-field cron, including lists, ranges, steps, JAN–DEC and SUN–SAT names, and @hourly, @daily, @weekly, @monthly and @yearly.",
    sections: [
      {
        heading: "The five fields",
        body: [
          "minute (0–59), hour (0–23), day of the month (1–31), month (1–12 or JAN–DEC) and day of the week (0–7 or SUN–SAT, where 0 and 7 are both Sunday). * means every value, a-b a range, a,b a list, and */n or a-b/n every nth value.",
          "One rule surprises people: if both the day-of-month and day-of-week fields are restricted, cron runs when either matches. 0 0 13 * 5 runs on every 13th and on every Friday, not only on Friday the 13th.",
        ],
      },
      {
        heading: "Time zones",
        body: [
          "Cron runs in the server's time zone, which on most servers and containers is UTC. The run times here are shown in your browser's time zone, so if your server is on UTC, a 09:00 job runs at 15:00 in Bangladesh.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does */5 * * * * mean?",
        answer: "Every 5th minute: at minute 0, 5, 10 and so on, every hour of every day.",
      },
      {
        question: "How do I run a cron job on weekdays only?",
        answer: "Use 1-5 in the day-of-week field. For example, 0 9 * * 1-5 runs at 09:00 Monday through Friday.",
      },
      {
        question: "Does this support a seconds field?",
        answer:
          "No. Standard cron (crontab, cronie, Kubernetes CronJobs, GitHub Actions schedules) has five fields. Six-field formats with seconds, as in Quartz or Spring, are flagged rather than misread.",
      },
    ],
    relatedService: "docker-devops-deployment",
    applicationCategory: "DeveloperApplication",
  },
  {
    slug: "unix-timestamp-converter",
    name: "Unix timestamp converter",
    category: "Developer",
    summary: "Epoch time to date and back, in seconds or milliseconds, with UTC, Bangladesh time and your own.",
    metaTitle: "Unix Timestamp Converter: epoch to date, with Bangladesh time",
    metaDescription:
      "Convert a Unix timestamp to a date and a date to a timestamp, in seconds, milliseconds or microseconds, with UTC, Bangladesh time (UTC+6) and your time zone.",
    headline: "Unix timestamp converter",
    intro:
      "Convert epoch time to a readable date, or a date to a Unix timestamp. Seconds, milliseconds, microseconds and nanoseconds are detected from the number's length, and results are shown in UTC, Bangladesh time and your own time zone.",
    sections: [
      {
        heading: "What a Unix timestamp is",
        body: [
          "The number of seconds since 1 January 1970 00:00:00 UTC, not counting leap seconds. It's the same everywhere at the same moment, which is why APIs, databases and logs use it; the time zone only matters when you display it.",
          "JavaScript's Date.now() returns milliseconds (13 digits), while Python's time.time(), PHP's time() and date +%s return seconds (10 digits). Mixing them up gives dates in 1970 or far in the future.",
        ],
      },
      {
        heading: "Getting the current timestamp",
        body: [
          "Python: int(time.time()) · JavaScript: Math.floor(Date.now() / 1000) · PHP: time() · Bash: date +%s · PostgreSQL: extract(epoch from now()) · Django: int(timezone.now().timestamp()).",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I tell if a timestamp is in seconds or milliseconds?",
        answer:
          "By its length: today's time is 10 digits in seconds and 13 in milliseconds. The converter reads 12–14 digits as milliseconds, 15–16 as microseconds and 17 or more as nanoseconds.",
      },
      {
        question: "What time zone is Bangladesh in?",
        answer: "Bangladesh Standard Time, UTC+6, all year: there's no daylight saving time. So 00:00 UTC is 06:00 in Dhaka.",
      },
      {
        question: "What is the year 2038 problem?",
        answer:
          "Systems that store the timestamp as a signed 32-bit integer overflow at 2147483647, which is 03:14:07 UTC on 19 January 2038. 64-bit timestamps don't have this problem.",
      },
    ],
    applicationCategory: "DeveloperApplication",
  },
  {
    slug: "bijoy-to-unicode-converter",
    name: "Bijoy to Unicode converter",
    category: "Bangla",
    summary: "Bangla text from Bijoy (SutonnyMJ) to Unicode and back, for the web, Word, Facebook and search. Converted in your browser.",
    metaTitle: "Bijoy to Unicode Converter (and Unicode to Bijoy), free",
    metaDescription:
      "Convert Bangla text from Bijoy (SutonnyMJ) to Unicode, or Unicode back to Bijoy, free in your browser. Handles conjuncts, ref and ya-phala; nothing is uploaded.",
    headline: "Bijoy to Unicode converter",
    intro:
      "Paste Bangla text typed in Bijoy (SutonnyMJ and other MJ fonts) to get Unicode Bangla you can use on websites, Facebook, Google Docs and Word with any Bangla font, or convert Unicode back to Bijoy for older design and print files.",
    sections: [
      {
        heading: "Why Bijoy text needs converting",
        body: [
          "Bijoy is an older ANSI encoding: it stores Bangla letters as Latin characters and relies on a SutonnyMJ-style font to draw them, so আমার is saved as Avgvi. Without that font, or anywhere online, it shows up as random letters and can't be searched.",
          "Unicode gives every Bangla letter its own code, so the text displays correctly with any Bangla font, on any device, and search engines can read it. Government, newspaper and print workflows still often use Bijoy, which is why both directions are useful.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "The converter reorders vowel signs that Bijoy types before the consonant (like ি and ে), rebuilds conjuncts, ref and ya-phala, and maps Bijoy digits to Bangla digits. \"Keep English words\" leaves English words in mixed text as they are instead of converting them as Bijoy.",
          "It uses the open-source @kovapdf/bijoy-unicode engine (MIT licence), loaded only when you start converting, and runs entirely in your browser.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I convert Bijoy to Unicode?",
        answer:
          "Paste the Bijoy text into the box on this page with \"Bijoy → Unicode\" selected, then copy the Unicode result. It works for text typed in SutonnyMJ and other MJ fonts.",
      },
      {
        question: "Why does my Bangla text show as English letters like Avgvi?",
        answer:
          "It was typed in Bijoy, which stores Bangla as Latin characters for a SutonnyMJ font. On a computer or site without that font it shows the raw letters. Converting it to Unicode fixes it everywhere.",
      },
      {
        question: "Can I convert Unicode back to Bijoy?",
        answer:
          "Yes. Choose \"Unicode → Bijoy\", paste Unicode Bangla, and paste the result into a document that uses a SutonnyMJ font.",
      },
      {
        question: "Is my text uploaded anywhere?",
        answer: "No. The conversion runs in your browser, and the text isn't sent to a server or stored.",
      },
    ],
    applicationCategory: "UtilitiesApplication",
  },
];

export const findTool = (slug: string) => tools.find((t) => t.slug === slug);
