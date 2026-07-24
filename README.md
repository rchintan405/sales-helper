# Sales Helper

Sales Helper is a modern web application designed to help sales teams create, manage, and refine proposals with greater speed and consistency. The platform combines AI-assisted drafting, reusable templates, saved proposal history, and a streamlined dashboard to support the full proposal workflow.

## Overview

Sales Helper provides a centralized workspace for:
- Creating and editing proposals with AI support
- Managing reusable templates and saved documents
- Reviewing proposal history and previewing final output
- Tracking analytics and account-related settings
- Supporting collaboration through an integrated dashboard experience

## Key Features

- AI-assisted proposal creation and refinement
- Reusable proposal templates
- Saved proposal history and document preview
- Dashboard for proposals, templates, analytics, and settings
- Modern user experience built with Next.js and TypeScript

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js APIs with TypeScript
- Database: PostgreSQL with Drizzle ORM
- AI integrations: OpenAI and Anthropic
- File and document handling: PDF generation and storage support

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A PostgreSQL database
- API credentials for AI and storage services

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local environment file named `.env.local` and add the required variables.
3. Start the development server:
   ```bash
   npm run dev
   ```

### Required Environment Variables

Set the following variables in your environment:

- `DATABASE_URL`
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `CONTABO_ENDPOINT`
- `CONTABO_REGION`
- `CONTABO_ACCESS_KEY`
- `CONTABO_SECRET_KEY`
- `CONTABO_BUCKET_NAME`

## Build

To create a production build, run:

```bash
npm run build
```

## Project Purpose

Sales Helper is built to simplify proposal workflows for sales teams by reducing manual effort, improving consistency, and making proposal management easier from start to finish.