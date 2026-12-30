# CIPHER v4 — Cyber Intelligence & SecOps Workbench

<div align="center">

**Modular Threat Intelligence, Telemetry & Operational Workspace**

[![Production](https://img.shields.io/badge/Vercel-Live%20Frontend-000000?style=for-the-badge&logo=vercel)](https://cipher-v-4-1gdg.vercel.app)
[![Frontend](https://img.shields.io/badge/Frontend-Next.js-111827?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Status](https://img.shields.io/badge/Architecture-Split%20Deployment-2563EB?style=for-the-badge)](#deployment-architecture)

</div>

> **Scope Note:** CIPHER v4 is structured for defensive security workflows, OSINT/telemetry visualization, and authorized operational analysis. Always verify target scope and legal authorization before running network or lookup modules.

---

## Overview

**CIPHER v4** pairs a dark-mode, glassmorphic Next.js operations interface with a Python/FastAPI service layer. It is designed around an Arsenal-to-Workspace workflow with live telemetry streaming, run history, mission/report snapshots, and 2D/3D spatial views.

### Key Capabilities
- **Ops Workspace & Telemetry Stream:** Interactive module execution (e.g., WHOIS/DNS workflows), execution profiles (`stealth`, `standard`, `deep`), and real-time console output.
- **Spatial & Threat Views:** WebGL/Canvas-backed `Network3D` and `ThreatMap` visualizations with error boundaries and context cleanup.
- **Missions, History & Reports:** Persistent run records, mission tracking, and exportable report snapshots.
- **Mobile-First Responsiveness:** Adaptive navigation (`MobileNav`), safe-area handling, and first-visit vs. repeat-visit `BootSequence` gating.

---

## Deployment Architecture

Because Vercel's multi-service configuration was bypassed in favor of a standalone frontend release, the project is currently split across two deployment targets:

```text
                        ┌────────────────────────────────────┐
                        │  Vercel (Standalone Frontend)      │
                        │  [https://cipher-v-4-1gdg.vercel.app](https://cipher-v-4-1gdg.vercel.app)│
                        │  Next.js (App Router + UI)         │
                        └─────────────────┬──────────────────┘
                                          │ HTTPS + CORS
                                          │ (NEXT_PUBLIC_API_URL)
                                          ▼
                        ┌────────────────────────────────────┐
                        │  External Python / Docker Host     │
                        │  FastAPI Backend (backend/)        │
                        │  WHOIS / DNS / Persistence APIs    │
                        └────────────────────────────────────┘
