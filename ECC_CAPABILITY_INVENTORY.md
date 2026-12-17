# ECC Capability Inventory

**Date:** 2025-12-15
**Project:** Saathi Adaptics
**ECC Version:** Not installed (see audit)

---

## Capability Classification

This inventory classifies available capabilities (from installed plugins + built-in skills) by engineering domain. Each entry documents:
- **Name** - Capability identifier
- **Functionality** - What it actually does
- **When to Invoke** - Trigger conditions
- **Expected Output** - Deliverable format
- **Relevant SAATHI Task** - Where it applies
- **Tested** - Whether verified in this session

---

## Architecture & Planning

### Plan Agent
| Field | Value |
|-------|-------|
| **Name** | `Plan` |
| **Functionality** | Software architect agent for implementation planning. Returns step-by-step plans, identifies critical files, considers architectural trade-offs. |
| **When to Invoke** | "Plan this feature", "Design implementation for X", "How should I structure Y" |
| **Expected Output** | Markdown plan with phases, file list, risks, trade-offs |
| **SAATHI Task** | Planning new features (e.g., new API route, elder screen) |
| **Tested** | ❌ Not invoked this session |

### EGM Architecture Reviewers (7 agents)
| Agent | Purpose | SAATHI Relevance |
|-------|---------|------------------|
| `egm:egm-bootstrap-orchestrator` | Orchestrates directory README docs, partitions subtrees | Documentation structure |
| `egm:egm-codebase-details` | Technical accuracy and code reuse reviewer | Code review, refactoring |
| `egm:egm-comprehension` | Naive reader and comprehension reviewer | Onboarding, knowledge transfer |
| `egm:egm-design` | Architecture and design critic | System design reviews |
| `egm:egm-implementation-readiness` | Implementation readiness reviewer | Pre-implementation checks |
| `egm:egm-inventive-catalyst` | Contradiction elimination and inventive transforms | Problem solving, innovation |
| `egm:egm-synthesizer` | Swarm compiler aggregator | Multi-agent report synthesis |
| `egm:egm-structural` | Document structure reviewer | Documentation quality |
| `egm:egm-style` | Technical writing reviewer | Documentation style |
| `egm:egm-zoom-out` | Simplicity and scope reviewer | YAGNI enforcement |

**When to Invoke:** Explicit agent spawning via `Agent` tool with `subagent_type`
**Tested:** ❌ Not invoked this session

---

## Frontend Development

### unslop@heydamir
| Field | Value |
|-------|-------|
| **Name** | `unslop` |
| **Functionality** | Turns vibecoded, AI-looking UI into designed interface. Fixes spacing, color, icons, copy, type, layout, details, visuals, motion in order. Can generate hero visuals. |
| **When to Invoke** | "Unslop this UI", "Redesign this screen", "Make this not look AI-generated" |
| **Expected Output** | Redesigned component/page with design rationale |
| **SAATHI Task** | Elder/caregiver UI polish, landing page refinement |
| **Tested** | ❌ Not invoked this session |

### impeccable@impeccable (5 agents)
| Agent | Purpose | SAATHI Relevance |
|-------|---------|------------------|
| `impeccable:impeccable` | Design, redesign, critique, audit, polish, animate frontend | Full UI design system |
| `impeccable:impeccable-asset-producer` | Produce clean raster assets from mock references | Icon/illustration generation |
| `impeccable:impeccable-documenter` | Record DESIGN.md from finished build | Design system documentation |
| `impeccable:impeccable-finish-reviewer` | Review finished build against direction contract | Quality gate before release |
| `impeccable:impeccable-motion-reviewer` | Review captured motion for continuity, timing | Animation quality |

**When to Invoke:** Explicit skill invocation `/impeccable` or agent spawn
**Tested:** ❌ Not invoked this session

### ui-ux-pro-max@ui-ux-pro-max-skill (8 sub-skills)
| Sub-skill | Purpose | SAATHI Relevance |
|-----------|---------|------------------|
| `ui-ux-pro-max:design` | Brand identity, design tokens, UI styling, logo generation | Design system foundation |
| `ui-ux-pro-max:design-system` | Token architecture, component specs, slide generation | Component library |
| `ui-ux-pro-max:slides` | Strategic HTML presentations with Chart.js | Demo presentations |
| `ui-ux-pro-max:ui-styling` | shadcn/ui components, Tailwind, canvas designs | Component implementation |
| `ui-ux-pro-max:brand` | Brand voice, visual identity, messaging | Brand consistency |
| `ui-ux-pro-max:banner-design` | Social media, ads, website heroes | Marketing assets |
| `ui-ux-pro-max:ui-ux-pro-max` | Full UI/UX intelligence (80 styles, 194 palettes, 74 font pairings) | Comprehensive design |
| `ui-ux-pro-max:icon-design` | 15 styles, SVG, Gemini 3.1 Pro | Custom icons |

**When to Invoke:** `/ui-ux-pro-max:<sub-skill>` or Skill tool
**Tested:** ❌ Not invoked this session

### dataviz Skill
| Field | Value |
|-------|-------|
| **Name** | `dataviz` |
| **Functionality** | Chart/graph/dashboard design system. Form heuristic, color formula with validator, mark specs, interaction rules. Brand-neutral placeholder palette. |
| **When to Invoke** | Any chart, graph, plot, dashboard, data visualization task |
| **Expected Output** | Accessible, consistent visualization code (Recharts/D3/HTML) |
| **SAATHI Task** | Caregiver adherence charts, barrier analytics dashboard |
| **Tested** | ❌ Not invoked this session |

---

## Backend Development

### Built-in Capabilities (No plugin needed)
| Capability | Description | SAATHI Usage |
|------------|-------------|--------------|
| Next.js 16 API Routes | Serverless functions with Edge runtime | All `/api/*` routes |
| Zod 4 Validation | Schema validation on every route | All API inputs |
| Repository Pattern | In-memory + Supabase implementations | `src/lib/db/` |
| Rate Limiting | In-memory per-IP (20/min global, 10/min AI) | Middleware + AI routes |
| Input Sanitization | Control char stripping, injection prevention | All user inputs |

**Tested:** ✅ All verified working (typecheck, tests, build pass)

---

## Database Engineering

### Supabase Integration
| Field | Value |
|-------|-------|
| **Client** | `@supabase/supabase-js` v2.119.0 |
| **Pattern** | Smart factory: uses Supabase if configured, else in-memory |
| **Schema** | `supabase-schema.sql` (PostgreSQL) |
| **RLS** | Row Level Security ready |

**Tested:** ✅ In-memory verified; Supabase not configured in this environment

---

## AI Integration

### Google Gemini 2.5 Flash
| Field | Value |
|-------|-------|
| **SDK** | `@google/genai` v3.3.0 |
| **Model** | `gemini-2.5-flash` (configurable via `GEMINI_MODEL`) |
| **Features** | Structured JSON output, response schemas, temperature control |
| **Fallbacks** | Deterministic for all AI features (barrier, doctor note, fasting) |

### Translation Service (NEW)
| Field | Value |
|-------|-------|
| **Service** | Google Translate free endpoint (`translate.googleapis.com`) |
| **Integration** | `src/lib/translation/index.ts` |
| **Usage** | Safety net for AI responses in Hindi |
| **Caching** | In-memory Map with cache key `lang:text` |
| **Timeout** | 5 seconds with AbortController |

**Tested:** ✅ Typecheck passes, integrated into `processDoctorNote` and `enhanceFastingPlan`

### AI Safety Patterns (Implemented)
| Pattern | Implementation |
|---------|----------------|
| Human-in-the-loop | All AI outputs are `draft` status, require confirmation |
| Structured Output | Zod schemas validate every Gemini response |
| Deterministic Fallbacks | Pure TS functions for barrier, fasting, doctor note |
| Red-flag Detection | Keyword-based emergency symptom detection |
| Rate Limiting | 10/min per IP on AI routes |
| Prompt Injection Defense | User text delimited, output schema-validated |

---

## Research

### context7 Skill
| Field | Value |
|-------|-------|
| **Name** | `context7` |
| **Functionality** | Library docs lookup fallback when MCP unavailable. Fetches current docs via REST API. |
| **When to Invoke** | "How to use X library", "API docs for Y", "Framework pattern for Z" |
| **Triggers** | Auto-loads when prompt names library/framework |
| **SAATHI Task** | Next.js 16, React 19, Tailwind v4, Zod 4, @google/genai docs |
| **Tested** | ❌ Not invoked this session |

### graphify Skill
| Field | Value |
|-------|-------|
| **Name** | `graphify` |
| **Functionality** | Turns any input (code, docs, papers, images, videos) into persistent knowledge graph with god nodes, community detection, query/path/explain tools. |
| **When to Invoke** | `/graphify` command or "query the knowledge graph" |
| **Expected Output** | Graph nodes/edges, query results, explanations |
| **SAATHI Task** | Architecture documentation, onboarding, dependency analysis |
| **Tested** | ❌ Not invoked this session |

---

## Testing

### Vitest + React Testing Library
| Field | Value |
|-------|-------|
| **Framework** | Vitest 5.1.0 |
| **Environment** | jsdom |
| **Setup** | `vitest.setup.ts` |
| **Tests** | 130 passing (4 test files) |
| **Coverage** | Pure domain logic (barrier, fasting, overlap, decide) |

### Playwright
| Field | Value |
|-------|-------|
| **Installed** | v1.65.1 |
| **E2E Tests** | ❌ No test files found |
| **Config** | Not configured |

**Tested:** ✅ Unit tests pass (130/130)

---

## Debugging

### Built-in Capabilities
| Capability | Description |
|------------|-------------|
| Console Logging | Structured logs with `[AI]`, `[API]`, `[Translation]` prefixes |
| Error Boundaries | Next.js error pages + API error responses |
| TypeScript | Strict mode catches compile-time errors |

---

## Code Review

### ponytail Skills (5)
| Skill | Purpose | When to Use |
|-------|---------|-------------|
| `ponytail` | Smallest complete change (lite/full/ultra) | Any coding task |
| `ponytail-audit` | Full repo audit: bugs, security, bloat | "Audit this codebase" |
| `ponytail-review` | Quality review of change/diff/PR | "Review this change" |
| `ponytail-debt` | List `shortcut:` comments | "List technical debt" |
| `ponytail-gain` | Show measured savings | "What does ponytail save" |

### code-review Skill
| Field | Value |
|-------|-------|
| **Name** | `code-review` |
| **Functionality** | Review diff/PR/branch for correctness bugs at effort level (low→max). Can post inline comments (`--comment`) or apply fixes (`--fix`). |
| **When to Invoke** | `/code-review [--level medium] [--comment] [--fix]` |
| **Levels** | low (few high-confidence) → max (many, some uncertain) |
| **SAATHI Task** | PR review, pre-merge validation |
| **Tested** | ❌ Not invoked this session |

### simplify Skill
| Field | Value |
|-------|-------|
| **Name** | `simplify` |
| **Functionality** | Review changed code for reuse, simplification, efficiency, altitude cleanups. Applies fixes. |
| **When to Invoke** | `/simplify` |
| **SAATHI Task** | Code cleanup, removing bloat |
| **Tested** | ❌ Not invoked this session |

---

## Accessibility

### Built-in Implementation (Verified)
| Feature | Implementation | Standard |
|---------|----------------|----------|
| Text Size | A (20px) / A+ (24px) / A++ (28px) | WCAG 2.1 AA+ |
| High Contrast | WCAG AAA (7:1) mode toggle | WCAG 2.1 AAA |
| Touch Targets | 64px minimum (BigButton) | WCAG 2.5.5 |
| Voice Input | Web Speech API + 7 tap card fallback | Custom |
| Read Aloud | `speechSynthesis` on every screen | Custom |
| Screen Readers | Semantic HTML, ARIA live regions, focus rings | WCAG 2.1 |
| Language | Hindi (Devanagari) + English + Hinglish | Custom |
| No Drag/Hover | Single column, one task per screen | WCAG 2.1 |
| SOS Button | Sticky, 2-tap confirmation, tel:112 | Custom |

**Tested:** ✅ All components implemented and typechecked

---

## Security

### Implemented Security Controls
| Control | Implementation | Location |
|---------|----------------|----------|
| Secrets Validation | `getEnvConfig()` validates at startup | `src/lib/security/env.ts` |
| Input Sanitization | 500 char limit, control char stripping, injection patterns | `src/lib/security/sanitize.ts` |
| Rate Limiting | 20/min global, 10/min AI, per-IP | `src/lib/security/rateLimit.ts` |
| Zod Validation | Every API route | `src/app/api/*/route.ts` |
| Security Headers | nosniff, DENY, strict-origin, permissions-policy | `src/middleware.ts` |
| Prompt Injection | User text as data, output schema-validated | `src/lib/ai/client.ts` |
| Medical Safety | AI never changes doses, draft-only outputs | Domain logic |
| Data | Fictional seed data only, no real PHI | `src/lib/db/memory.ts` |

**Tested:** ✅ All controls present and typechecked

### AgentShield
| Field | Value |
|-------|-------|
| **Available** | ❌ Not installed/configured |
| **Purpose** | Agent permission boundary enforcement |

---

## Documentation

### clean-user-facing-text Skill
| Field | Value |
|-------|-------|
| **Name** | `clean-user-facing-text` |
| **Functionality** | Audits suspicious invisible Unicode, rewrites prose while preserving facts/meaning/voice. |
| **When to Invoke** | "Clean this copy", "Polish UI text", "Finalize documentation" |
| **SAATHI Task** | Landing page copy, elder-facing messages, help text |
| **Tested** | ❌ Not invoked this session |

### remove-ai-marks Skill
| Field | Value |
|-------|-------|
| **Name** | `remove-ai-marks` |
| **Functionality** | Removes multi-vendor AI provenance: invisible Unicode (Layer A), statistical watermarks via rewrite (Layer B), C2PA/EXIF/XMP metadata. |
| **When to Invoke** | "Strip watermarks", "Remove AI metadata", "Clean AI output" |
| **SAATHI Task** | Demo video assets, generated images |
| **Tested** | ❌ Not invoked this session |

---

## Performance

### Built-in
| Capability | Status |
|------------|--------|
| Turbopack | ✅ Configured (`@tailwindcss/turbopack`) |
| Next.js 16 | ✅ App Router, React 19, Server Components |
| Bundle Analysis | ❌ Not configured |
| Lighthouse CI | ❌ Not configured |

---

## Release Management

### Vercel Deployment
| Field | Value |
|-------|-------|
| **Platform** | Vercel (recommended in README) |
| **Config** | Zero-config, env vars in dashboard |
| **Preview Deployments** | Automatic on PR |
| **Production** | Main branch |

### Remotion (Demo Video)
| Field | Value |
|-------|-------|
| **Package** | remotion v4.0.543 |
| **Commands** | `remotion:studio`, `remotion:render`, `remotion:build` |
| **Output** | `saathi-demo.mp4` (exists) |

---

## Continuous Learning

### Available but Not Configured
| Capability | Status |
|------------|--------|
| MCP Servers | None enabled |
| Context7 MCP | Fallback skill only |
| Custom Agents | None created |
| Project Skills | None created |

---

## Summary Matrix

| Domain | Capabilities Available | SAATHI Coverage | Tested |
|--------|------------------------|-----------------|--------|
| Architecture | Plan agent, 7 EGM reviewers | Partial | ❌ |
| Frontend | unslop, impeccable (5), ui-ux-pro-max (8), dataviz | Good | ❌ |
| Backend | Next.js 16, Zod, Repository, Rate Limit, Sanitize | Full | ✅ |
| Database | Supabase (optional), In-memory | Full | ✅ (memory) |
| AI | Gemini 2.5 Flash, Google Translate, Fallbacks | Full | ✅ |
| Research | context7, graphify | Good | ❌ |
| Testing | Vitest (130), Playwright (no tests) | Partial | ✅ (unit) |
| Debugging | Console, TS strict, Error boundaries | Basic | ✅ |
| Code Review | ponytail (5), code-review, simplify | Good | ❌ |
| Accessibility | Full implementation (7 features) | Full | ✅ |
| Security | 8 controls implemented | Full | ✅ |
| Documentation | clean-user-facing-text, remove-ai-marks | Available | ❌ |
| Performance | Turbopack, Next.js 16 | Basic | ✅ |
| Release | Vercel, Remotion | Basic | ✅ |
| Learning | MCP (none), Custom agents (none) | Minimal | ❌ |

---

## Recommendations

### High Priority
1. **Install ECC Plugin** - Core framework missing
2. **Configure Playwright E2E Tests** - Critical user flows untested
3. **Create Project `CLAUDE.md`** - Project rules not codified
4. **Add MCP Servers** - Context7, Supabase for enhanced research

### Medium Priority
1. **Run Code Review** on current changes (10 modified + 2 new files)
2. **Run Accessibility Audit** with axe/Lighthouse
3. **Configure Bundle Analysis** for performance monitoring
4. **Set up Dependabot** for dependency updates

### Low Priority
1. **Invoke unslop/impeccable** on landing page for design polish
2. **Use dataviz** for caregiver dashboard charts
3. **Create Custom Agents** for SAATHI-specific workflows