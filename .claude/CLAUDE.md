# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run
No build step; open index.html locally — the app loads Chart.js from a CDN and everything is client-side. Screenshots can be verified headless via puppeteer if installed.

## Data Model & Storage
Runs are stored as an array of objects in localStorage under `run-data`: `{ date, distance (km), duration (min), hr }`. The model grows; new fields must be persisted to the same key to avoid losing history during deployment/redeploy — data is NOT bundled with the code.

## Architecture
Single-page: index.html + app.js. State lives in localStorage, rendered via Chart.js on window load and after each submission. Add a weekly stats view (groupBy week) before adding more complex views; keep all logic in app.js for now.

## Start A New Session Tomorrow
Next time you open Claude Code in this repo, just type `! npm install && node app.js` to verify your latest updates load from localStorage and the charts still render correctly. The dashboard is self-contained — no build or restart needed after changes.