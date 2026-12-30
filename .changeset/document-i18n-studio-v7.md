---
"@tinloof/sanity-document-i18n": major
---

Support Sanity Studio v7. The Sanity peer range is now `^6.27.0 || ^7.0.0`, so older v6 Studios must upgrade `sanity` first. The `@sanity/mutator` peer follows the same range, and `sanity-plugin-utils` is now `^3.0.3`. `@sanity/ui` and `@sanity/icons` are now regular dependencies instead of peers, so Studios no longer need to install them. Existing translation data and plugin configuration are unchanged.
