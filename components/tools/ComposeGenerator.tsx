"use client";

import Link from "next/link";
import { useState } from "react";
import { CopyButton } from "./CopyButton";

type Server = "runserver" | "gunicorn";
type FileKey = "compose" | "dockerfile" | "env" | "requirements" | "settings";

interface Options {
  project: string;
  python: string;
  postgres: string;
  server: Server;
  redis: boolean;
  port: string;
}

// The official postgres image moved its data directory in 18 (see the blog post
// on disappearing Postgres data): mount the parent from 18 on.
const pgDataPath = (major: string) => (Number(major) >= 18 ? "/var/lib/postgresql" : "/var/lib/postgresql/data");

function compose(o: Options) {
  const command =
    o.server === "gunicorn"
      ? `sh -c "python manage.py migrate && gunicorn ${o.project}.wsgi:application --bind 0.0.0.0:8000"`
      : `sh -c "python manage.py migrate && python manage.py runserver 0.0.0.0:8000"`;
  return `services:
  web:
    build: .
    command: ${command}
    env_file: .env
    ports:
      - "${o.port}:8000"
${o.server === "runserver" ? "    volumes:\n      - .:/app\n" : ""}    depends_on:
      db:
        condition: service_healthy
${o.redis ? "      redis:\n        condition: service_started\n" : ""}
  db:
    image: postgres:${o.postgres}
    env_file: .env
    volumes:
      - postgres_data:${pgDataPath(o.postgres)}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $\${POSTGRES_USER} -d $\${POSTGRES_DB}"]
      interval: 5s
      timeout: 5s
      retries: 10
${o.redis ? "\n  redis:\n    image: redis:7-alpine\n" : ""}
volumes:
  postgres_data:
`;
}

const dockerfile = (o: Options) => `FROM python:${o.python}-slim

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
`;

const env = (o: Options) => `# Copy to .env and change every value. Never commit .env.
DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=${o.server === "runserver" ? "1" : "0"}
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

POSTGRES_DB=app
POSTGRES_USER=app
POSTGRES_PASSWORD=change-me
POSTGRES_HOST=db
POSTGRES_PORT=5432
${o.redis ? "\nREDIS_URL=redis://redis:6379/0\n" : ""}`;

const requirements = (o: Options) =>
  ["Django>=5.2", "psycopg[binary]>=3.2", ...(o.server === "gunicorn" ? ["gunicorn>=23"] : []), ...(o.redis ? ["redis>=5"] : [])].join(
    "\n",
  ) + "\n";

const settings = (o: Options) => `# ${o.project}/settings.py
import os

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = os.environ.get("DJANGO_DEBUG") == "1"
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",")

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ["POSTGRES_DB"],
        "USER": os.environ["POSTGRES_USER"],
        "PASSWORD": os.environ["POSTGRES_PASSWORD"],
        "HOST": os.environ.get("POSTGRES_HOST", "db"),
        "PORT": os.environ.get("POSTGRES_PORT", "5432"),
    }
}
${
  o.redis
    ? `
CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.redis.RedisCache",
        "LOCATION": os.environ["REDIS_URL"],
    }
}
`
    : ""
}`;

const files: { key: FileKey; name: string; build: (o: Options) => string }[] = [
  { key: "compose", name: "docker-compose.yml", build: compose },
  { key: "dockerfile", name: "Dockerfile", build: dockerfile },
  { key: "env", name: ".env.example", build: env },
  { key: "requirements", name: "requirements.txt", build: requirements },
  { key: "settings", name: "settings.py", build: settings },
];

export function ComposeGenerator() {
  const [o, setO] = useState<Options>({
    project: "config",
    python: "3.13",
    postgres: "17",
    server: "runserver",
    redis: false,
    port: "8000",
  });
  const [tab, setTab] = useState<FileKey>("compose");
  const set = <K extends keyof Options>(k: K, v: Options[K]) => setO((prev) => ({ ...prev, [k]: v }));

  const projectValid = /^[A-Za-z_][A-Za-z0-9_]*$/.test(o.project);
  const portValid = /^\d{2,5}$/.test(o.port) && Number(o.port) <= 65535;
  const current = files.find((f) => f.key === tab)!;
  const text = current.build({
    ...o,
    project: projectValid ? o.project : "config",
    port: portValid ? o.port : "8000",
  });

  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="cg-project" className="tool-label">
            Django project package
          </label>
          <input
            id="cg-project"
            className="tool-input font-[family-name:var(--font-technical)]"
            value={o.project}
            aria-invalid={!projectValid}
            onChange={(e) => set("project", e.target.value.trim())}
          />
        </div>
        <div>
          <label htmlFor="cg-python" className="tool-label">
            Python
          </label>
          <select id="cg-python" className="tool-input" value={o.python} onChange={(e) => set("python", e.target.value)}>
            {["3.14", "3.13", "3.12"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cg-postgres" className="tool-label">
            PostgreSQL
          </label>
          <select id="cg-postgres" className="tool-input" value={o.postgres} onChange={(e) => set("postgres", e.target.value)}>
            {["18", "17", "16"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <span className="tool-label">Server</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Server">
            <button type="button" className="tool-seg" aria-pressed={o.server === "runserver"} onClick={() => set("server", "runserver")}>
              Development
            </button>
            <button type="button" className="tool-seg" aria-pressed={o.server === "gunicorn"} onClick={() => set("server", "gunicorn")}>
              Gunicorn
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="cg-port" className="tool-label">
            Port on your machine
          </label>
          <input
            id="cg-port"
            className="tool-input"
            inputMode="numeric"
            value={o.port}
            aria-invalid={!portValid}
            onChange={(e) => set("port", e.target.value.replace(/\D/g, ""))}
          />
        </div>
        <label className="flex cursor-pointer items-center gap-3 self-end pb-2 text-sm">
          <input
            type="checkbox"
            className="accent-[var(--color-accent)]"
            checked={o.redis}
            onChange={(e) => set("redis", e.target.checked)}
          />
          Add Redis (cache)
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Generated files">
          {files.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={tab === f.key}
              className="tool-seg font-[family-name:var(--font-technical)] text-xs"
              onClick={() => setTab(f.key)}
            >
              {f.name}
            </button>
          ))}
        </div>
        <CopyButton text={text} label={`Copy ${current.name}`} />
      </div>
      <pre key={tab} role="tabpanel" className="tool-code tool-pop mt-3 max-h-[28rem]">
        {text}
      </pre>
      <p className="mt-3 text-xs text-[var(--color-text-muted)]">
        Put a real key in <code>DJANGO_SECRET_KEY</code>: the{" "}
        <Link href="/tools/django-secret-key-generator" className="text-[var(--color-accent)] hover:underline">
          secret key generator
        </Link>{" "}
        has an .env-safe option.
      </p>
    </div>
  );
}
