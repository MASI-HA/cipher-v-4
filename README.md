<div align="center">

# CIPHER v4

**Cyber Intelligence, Telemetry & SecOps Operations Workbench**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-cipher--v--4--1gdg.vercel.app-0B0F19?style=for-the-badge&logo=vercel&logoColor=white)](https://cipher-v-4-1gdg.vercel.app)
[![Latest Deployment](https://img.shields.io/badge/Deployment-5yjxnlq7d-111827?style=for-the-badge&logo=vercel&logoColor=38BDF8)](https://cipher-v-4-1gdg-5yjxnlq7d-masihas-projects-9274d506.vercel.app)
[![Repository](https://img.shields.io/badge/GitHub-MASI--HA%2Fcipher--v--4-181717?style=for-the-badge&logo=github)](https://github.com/MASI-HA/cipher-v-4)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js-000000?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)

[Live Production](https://cipher-v-4-1gdg.vercel.app) · [Deployment Snapshot](https://cipher-v-4-1gdg-5yjxnlq7d-masihas-projects-9274d506.vercel.app) · [Architecture](#architecture) · [Deployment Guide](#deployment-guide)

</div>

> **Authorized Use Only:** CIPHER v4 is built for defensive security workflows, OSINT/telemetry visualization, and authorized operational analysis. Ensure explicit authorization and scope verification before executing network lookups or scans.

---

## Live Deployment & Status

| Target | URL | Role | Status |
| :--- | :--- | :--- | :--- |
| **Production Domain** | https://cipher-v-4-1gdg.vercel.app | Standalone Next.js Frontend | Live (`Ready`) |
| **Latest Release URL** | https://cipher-v-4-1gdg-5yjxnlq7d-masihas-projects-9274d506.vercel.app | Immutable Vercel Build | Verified |
| **Backend Service (`backend/`)** | External / Self-Hosted (`NEXT_PUBLIC_API_URL`) | FastAPI + Telemetry/Lookup API | Pending External Host |

---

## Overview

**CIPHER v4** combines a dark-mode, glassmorphic **Next.js** operations interface with a modular **FastAPI** backend designed for target execution, telemetry streaming, threat visualization, and mission reporting.

### Core Modules
- **Ops Workspace & Telemetry Stream:** Module selector (`WHOIS Lookup`, execution profiles `stealth` / `standard` / `deep`), target input, and live console logs.
- **Spatial & Threat Views:** `Network3D` and `ThreatMap` components with WebGL context disposal and React Error Boundaries.
- **History, Missions & Reports:** Run tracking, mission snapshots, and structured export workflows.
- **Adaptive UX & Boot Flow:** First-visit vs. repeat-visit `BootSequence` gating, safe `localStorage` handling, and `MobileNav` ergonomics at `390px`.

---

## Architecture

Because Vercel's multi-service `vercel.json` validation blocked unified monorepo routing during import, the repository was decoupled into a **standalone Vercel frontend** and an **externally hosted FastAPI backend**:

```text
+-------------------------------------------------------+
|  Vercel (Standalone Frontend)                         |
|  [https://cipher-v-4-1gdg.vercel.app](https://cipher-v-4-1gdg.vercel.app)                   |
|  Next.js App Router, UI Shell, Error Boundaries       |
+--------------------------+----------------------------+
                           | HTTPS + CORS
                           | NEXT_PUBLIC_API_URL
                           v
+-------------------------------------------------------+
|  External Runtime (Docker / VPS / PaaS)               |
|  FastAPI Service (backend/)                           |
|  WHOIS / DNS Lookups, Persistence, Auth & CORS        |
+-------------------------------------------------------+
