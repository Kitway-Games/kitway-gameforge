# Real-Device Game Performance Testing — Specialist Guide

This skill owns **hardware-aware test planning, measurement honesty, and acceptance reporting** for browser games across phones, tablets, and desktops.

## Boundary vs Adjacent Skills

| Concern | Owning Skill |
| --- | --- |
| Physical device matrix, capture provenance, emulation vs real-hardware verdict rules, acceptance report validation | `real-device-game-performance-testing` (this skill) |
| Flame-graph diagnosis, GC reduction, allocation budgets, micro-benchmarks, repeatable lab harnesses | `game-performance-profiling` |
| Draw-call spikes, instancing, overdraw, shader compile stalls, LOD comparisons | `browser-rendering-performance` |
| Touch responsiveness, safe areas, virtual controls, mobile viewport quirks | `mobile-cross-device-optimization` |
| Cold boot asset streaming, bundle weight, CDN caching headers | `progressive-game-loading` |

## Handoff Contract

1. Produce a validated JSON report (`scripts/validate_device_report.py`).
2. Tag every failed or warning metric with scenario name, device tier, and browser/OS version.
3. Route CPU/GC stalls to `game-performance-profiling`, GPU/draw/shader stalls to `browser-rendering-performance`, and input-gesture latency to `mobile-cross-device-optimization`.
4. Never rewrite a `NOT VERIFIED` physical-device row as `PASS` based on desktop emulation.

## Pre-Release Quick Checklist

- [ ] Every tier in `device-test-matrix.md` has an explicit status (`VERIFIED`, `FAILED`, or `NOT VERIFIED`).
- [ ] At least one physical mid/low-tier mobile run is recorded before claiming mobile readiness.
- [ ] Frame-time percentiles (`p50`, `p95`, `p99`, `max_frame_ms`) are reported alongside average FPS.
- [ ] Long tasks (`>= 50 ms`) and shader/load hitches are logged separately from steady-state gameplay.
- [ ] Sustained-play duration tests thermal throttling and progressive GC/memory pressure.
- [ ] No fabricated metrics, unverified hardware claims, or PII/device serials appear in committed reports.
