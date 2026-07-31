<div align="center">

# 📝 Sales Helper

**A modern workspace that helps sales teams create, manage, and refine proposals — faster, smarter, and with total consistency.**

[![Next.js](https://img.shields.io/badge/Next.js-Frontend-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-lightgrey)](#)

</div>

---

## ✨ Overview

**Sales Helper** combines AI-assisted drafting, reusable templates, saved proposal history, and a streamlined dashboard to support the entire proposal workflow — from first draft to final send.

It provides a centralized workspace for:

- ✍️ Creating and editing proposals with AI support
- 📁 Managing reusable templates and saved documents
- 🕘 Reviewing proposal history and previewing final output
- 📊 Tracking analytics and account-related settings
- 🤝 Supporting collaboration through an integrated dashboard experience

---

## 🚀 Key Features

| Feature | Description |
|---|---|
| 🤖 **AI-Assisted Drafting** | Create and refine proposals with AI-powered suggestions |
| 🧩 **Reusable Templates** | Build once, reuse across proposals for speed and consistency |
| 📜 **Proposal History** | Access saved proposals with full document preview |
| 📊 **Unified Dashboard** | One place for proposals, templates, analytics, and settings |
| 🎨 **Modern UX** | Fast, responsive interface built with Next.js and TypeScript |

---

## 🧱 Tech Stack

| Layer | Tools |
|---|---|
| **Frontend** | Next.js, React, TypeScript, Tailwind CSS |
| **Backend** | Node.js APIs with TypeScript |
| **Database** | PostgreSQL with Drizzle ORM |
| **AI Integrations** | OpenAI, Anthropic |
| **Documents & Storage** | PDF generation and cloud storage support |

---

## ✅ Prerequisites

Before running this project locally, make sure you have:

- **Node.js** `18+`
- **npm**
- A **PostgreSQL** database
- API credentials for the AI and storage services listed below

---

## 🏁 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root and add the required variables (see below).

### 3. Start the development server

```bash
npm run dev
```

---

## 🔑 Required Environment Variables

```env
DATABASE_URL=your_postgres_connection_string
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
CONTABO_ENDPOINT=your_contabo_endpoint
CONTABO_REGION=your_contabo_region
CONTABO_ACCESS_KEY=your_contabo_access_key
CONTABO_SECRET_KEY=your_contabo_secret_key
CONTABO_BUCKET_NAME=your_contabo_bucket_name
```

> ⚠️ **Never commit real secrets to source control.** Keep `.env.local` out of version control and manage production credentials securely.

---

## 📦 Build

To create a production build:

```bash
npm run build
```

---

## 🎯 Project Purpose

Sales Helper is built to simplify proposal workflows for sales teams — reducing manual effort, improving consistency, and making proposal management easier from start to finish.

<div align="center">

Built with ❤️ by the **Kretoss** team

</div>