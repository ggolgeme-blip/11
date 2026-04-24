# Wireon

## Overview

Wireon Minecraft server website. pnpm workspace monorepo with shared API server and reviews/youtube integration.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Frontend**: React + Vite + Tailwind v4 + wouter (artifacts/wireon)
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM (lib/db)
- **Validation**: Zod, drizzle-zod

## Artifacts

- `artifacts/wireon` — main site (`/`)
- `artifacts/api-server` — REST API at `/api` (health, reviews, youtube channel scraping)
- `artifacts/mockup-sandbox` — design sandbox

## Key Commands

- `pnpm --filter @workspace/db run push` — push DB schema
- `pnpm --filter @workspace/api-server run dev` — run API server
- `pnpm --filter @workspace/wireon run dev` — run frontend

## Easter eggs

- **UnikumM head egg** — Donate page round logo (above "Поддержите сервер"). Click once: spin → fireworks + flying head. Persists via `localStorage.wireon_easter_egg_seen`.
- **Notixov egg** — fully removed in round 5.

## Reviews

- Public reviews stored in Postgres (`reviews` table). Cooldown: 1 review per IP per 32 days.
- **Duplicate-nick check**: case-insensitive (`lower(nick)`); server returns `409 {error:"nick_taken"}` → client displays localized error under nick field.

## Wiki

- Sections: Полезности · Команды · Крафты · Механики · Правила · 1 Сезон.
- Mechanics & Rules sections show a live "Последнее обновление: N дней назад" timer (Russian pluralization). Update timestamps live in `MECHANICS_UPDATED_AT` / `RULES_UPDATED_AT` constants in `wiki.tsx`.

## Sakura

- Petal animation in `seasonal-overlay.tsx` reacts to mouse cursor (mousemove + RAF push). CSS keyframe in `index.css` uses `translate`/`rotate` (not `transform`) so inline transform composes correctly.
