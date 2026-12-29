#!/usr/bin/env python3
"""Local Playwright HTTP smoke tests for built Canvas/template examples.
Fixes the previous `trypage.goto` syntax error and compiles cleanly under compileall.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import argparse
import json
import sys

def run_smoke(browser_name: str, out_dir: str, serve_dir: str) -> int:
    try:
        from playwright.sync_api import sync_playwright  # type: ignore
    except ModuleNotFoundError:
        print("Playwright is not installed. Run: python -m pip install -r requirements-browser.txt")
        return 2

    root = Path(serve_dir).resolve()
    if not root.is_dir():
        print(f"Serve directory not found: {root}")
        return 1
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=False)

    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    targets = ["templates/games/canvas-arcade", "templates/games/canvas-puzzle", "benchmarks/2d-canvas-lab"]
    results = {}
    try:
        with sync_playwright() as pw:
            browser = getattr(pw, browser_name).launch()
            for name in targets:
                errors = []
                page = browser.new_page(viewport={"width": 960, "height": 640}, has_touch=True)
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
                page.on("requestfailed", lambda r: errors.append(r.url))
                page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
                entry = {"status": "FAIL", "errors": errors}
                try:
                    page.goto(f"{base}/{name}/", wait_until="load")
                    page.wait_for_function("window.gameReady === true", timeout=20000)
                    if "puzzle" in name:
                        page.locator("#restart").click()
                        state = page.evaluate("window.gameState()")
                        assert isinstance(state.get("board"), list) and len(state["board"]) == 9
                    else:
                        x0 = page.evaluate("window.gameState().x")
                        page.keyboard.down("ArrowRight")
                        page.wait_for_function("x => window.gameState().x > x", arg=x0, timeout=5000)
                        page.keyboard.up("ArrowRight")
                        page.locator("#pause").click()
                        page.wait_for_function("window.gameState().paused === true", timeout=5000)
                        page.locator("#restart").click()
                        page.wait_for_function("window.gameState().paused === false", timeout=5000)
                        page.set_viewport_size({"width": 390, "height": 844})
                    if not errors:
                        entry["status"] = "PASS"
                except Exception as exc:
                    errors.append(str(exc))
                finally:
                    page.close()
                results[name] = entry
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        (out / "smoke.json").write_text(json.dumps(results, indent=2), encoding="utf-8")

    print(json.dumps({k: v["status"] for k, v in results.items()}, indent=2))
    return 0 if all(v["status"] == "PASS" for v in results.values()) else 1

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--browser", choices=["chromium", "firefox", "webkit"], default="chromium")
    p.add_argument("--out", default="reports/browser-smoke")
    p.add_argument("--dir", default=".")
    a = p.parse_args()
    sys.exit(run_smoke(a.browser, a.out, a.dir))
