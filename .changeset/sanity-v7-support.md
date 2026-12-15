---
"@tinloof/sanity-studio": major
"@tinloof/sanity-document-options": major
"@tinloof/sanity-media": major
"@tinloof/sanity-document-i18n": major
---

Support Sanity Studio v7. The peer range is now `^6.27.0 || ^7.0.0` (`^6.28.0 || ^7.0.0` for `@tinloof/sanity-document-i18n`), because the Sanity v7 releases of `@sanity/orderable-document-list`, `@sanity/studio-secrets` and `sanity-plugin-utils` need at least 6.27, and the private Sanity entry points that `@tinloof/sanity-document-i18n` now uses need 6.28. Studios on an older v6 release must upgrade `sanity` first.
