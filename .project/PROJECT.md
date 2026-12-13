# QanoonMate client

This repository is the Next.js client. Public marketing pages and the signed-in product live here.

## What this change is

A process foundation for a later public-site overhaul:

- Feature branch, pull request into `dev`, release pull request into `main`
- Structural rules and lint warnings
- Design rules that keep the current color tokens and ask for a clear public layout
- A public-page SEO guide

Pages are unchanged in this foundation.

## What stays

Color tokens stay in `app/globals.css`. Inter and Poppins stay the loaded font families. The canonical host used by metadata, `robots.ts`, and `sitemap.ts` is `https://qanoonmate.com` unless `NEXT_PUBLIC_BASE_URL` overrides it.

## What is out of this repo

Server and model code live in other repositories. Do not edit them as part of client public-site work.
