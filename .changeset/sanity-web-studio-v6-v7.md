---
"@tinloof/sanity-web": major
---

Support Sanity Studio v7 alongside v6. The Sanity peer is now `^6.12.0 || ^7.0.0`, and the GROQ dependency follows the same floor (`^6.12.0`).

Ship ESM only. The package is now `"type": "module"` and no longer builds CommonJS entry points. Require Node.js 22.12 or later, which can also `require()` the ESM build.
