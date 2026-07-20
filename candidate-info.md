# Candidate Information

Name: Rubi / Role: Technical Lead / Primary Technology Stack: React, Node.js, TypeScript

Primary AI Tool Used: Cursor / Project Option Selected: Support Ticket Management System (Core)

Assessment Start Date: 2026-07-20 / Submission Date: 2026-07-20

## Project Summary

A full-stack Support Ticket Management System that lets internal users create, view, update, comment on, search, and filter support tickets. Tickets progress through an enforced status state machine. Built with React (Vite), Node.js (Express), and SQLite.

## Tools Used

- **Cursor** — primary AI assistant for requirements, planning, implementation, testing, and documentation
- **Node.js 20+** — backend runtime
- **Express** — REST API
- **better-sqlite3** — local database persistence
- **React + Vite + TypeScript** — frontend SPA
- **Vitest + Supertest** — integration tests for state machine rules

## Setup Summary

```bash
npm install
npm run db:setup    # create schema and seed data
npm run dev         # starts API (3001) and frontend (5173)
npm test            # run integration tests
```
