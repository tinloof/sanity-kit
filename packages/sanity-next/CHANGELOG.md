# @tinloof/sanity-next

## 3.4.0

### Minor Changes

- 3bb0b75: Allow Sanity Studio v7 with a `^6.12.0 || ^7.0.0` peer range.

## 3.3.0

### Minor Changes

- d246baa: Add an optional per-redirect `keepQueryParameters` boolean, shown as "Keep query parameters" in Studio and defaulting to false. The redirect helper forwards incoming values only when the matched rule explicitly enables it, preserving repeated values for keys absent from the destination. Destination keys take priority; fragments, absolute URLs, status codes and existing lookup behavior remain unchanged.

## 3.2.0

### Minor Changes

- a60e8e0: Add opt-in exact query-string redirect matching before path fallback through `redirects.matchQueryString` in `initSanity` and both utility initializers. Expose custom redirect queries through `redirects.query`, preserving the existing `$paths` contract, published-only lookups, disabled stega, and 301/302 responses. Existing callers retain path-only behavior.

## 3.1.0

### Minor Changes

- 8d0ede5: Add optional `sitemap.query` configuration to `initSanity`, `initSanityUtils`, and `initSanityI18nUtils`, and a `query` option to the underlying sitemap helpers. Consumers can customize document filtering and date projections while keeping the zero-argument `generateSitemap()` route integration. Default queries, URL generation, and published-only fetching are unchanged. Custom i18n queries must return the requested locale and a translations array.

## 3.0.0

### Major Changes

- 94e9e1a: Require Sanity 6.12 or later within major 6 (`^6.12.0`) when Sanity is installed, and drop Sanity 5 support. The Sanity peer remains optional. Require next-sanity 13.3.4 or later within major 13 (`^13.3.4`) and drop next-sanity 12 support. Support Sanity client 7.26.2 and 8.6.1. Require Next.js 16.3.4 or later within major 16 and React/React DOM 19.2.4 or later within major 19. Update Portable Text to version 8 and align exported query, sitemap, redirect, and metadata types with current APIs.
  
  `initSanity` exposes the installed next-sanity version's `SanityLive`. In next-sanity 13, `revalidateSyncTags` becomes `action`; the `refreshOnFocus`, `refreshOnReconnect`, and `refreshOnMount` props and the `defineLive.fetchOptions` option are removed. The examples use a compatibility action for version 12 cache invalidation while a browser is connected. This does not restore focus/reconnect refresh or guarantee fresh content when no browser observes a publication. Consumers requiring that guarantee need server-side cache invalidation. See the [upstream migration guide](https://github.com/sanity-io/next-sanity/blob/main/packages/next-sanity/MIGRATE-v12-to-v13.md).
  
  Portable Text 8 preserves authored list-level jumps and parent numbering. Review custom list renderers and existing nested content. Stored content is unchanged.

## 2.0.3

### Patch Changes

- dd30b32:
- 90975e5: Fix type conflicts when consumers have a different version of `@sanity/client` installed:
  - Add `@sanity/client` to peerDependencies (following `next-sanity` pattern)
  - Update `@sanity/client` from `^7.14.1` to `^7.16.0`
  - Update `sanity` from `^5.7.0` to `^5.12.0`

  This ensures `SanityClient` types are compatible when passed to components like `InfiniteScroll`.

## 2.0.2

### Patch Changes

- 9270e6e: Allow null for ogImage in resolveSanityMetadata to support GROQ results

## 2.0.1

### Patch Changes

- 2d358f3:

## 2.0.0

### Major Changes

- abca273: **BREAKING CHANGE**: Updated peer dependencies to require Sanity v5, React 19.2.3+, Next.js 16.0.10+, and next-sanity v12.

  These minimum versions are required due to:
  - Sanity v5 dropping support for React < 19.2
  - next-sanity v12 requiring Next.js 16 and React 19.2
  - Critical security vulnerabilities (CVE-2025-55182, CVE-2025-67779) in earlier versions of React and Next.js

### Patch Changes

- 6a563a4: Support URL strings for ogImage in resolveSanityRouteMetadata

## 1.3.0

### Minor Changes

- 947c643: Add infinite scroll components, hooks, and utilities for enhanced Next.js integration

  ## New Components

  ### Infinite Scroll Components
  - `InfiniteScroll`: Opinionated infinite scroll component with automatic pagination parameter generation and sensible defaults for Sanity queries
  - `InfiniteScrollBase`: Lower-level infinite scroll component with full control over params, select, and hasMore logic for advanced use cases

  Both components support:
  - Automatic loading when scrolling (with Intersection Observer)
  - Manual "Load More" button triggering
  - SSR with initial data hydration
  - Custom intersection observer options

  ### UI Components
  - `SanityImage`: Standalone image component (previously only available through `initSanity`)

  ## New Hooks
  - `useInfiniteQuery`: SWR-based hook for infinite loading of Sanity data with type-safe query inference, pagination helpers (`paginationParams`), and result merging utilities (`mergePages`)
  - `useInView`: Intersection Observer hook for detecting when elements enter viewport (used internally by infinite scroll components)

  ## New Utilities
  - `createClient`: Factory function for creating Sanity clients with environment variable defaults and TypeScript-friendly configuration

  ## New Exports

  Added the following package exports:
  - `@tinloof/sanity-next/client/create-client`
  - `@tinloof/sanity-next/components/sanity-image`
  - `@tinloof/sanity-next/hooks`
  - `@tinloof/sanity-next/components/infinite-scroll`
  - `@tinloof/sanity-next/components/infinite-scroll-base`

  ## Dependencies
  - Add `@portabletext/react` (^6.0.0)
  - Add `@portabletext/types` (^4.0.0)
  - Add `swr` (^2.3.8)

### Patch Changes

- cc1b86d:

## 1.2.0

### Minor Changes

- 105e9c3: fix(sanity-next): pass authenticated client to `defineLive` when custom `live` config is provided\*\*

  When passing a custom `live` config to `initSanity()`, `sanityFetch` was broken because the client passed to `defineLive` wasn't configured with the token.

  Now we pass `client.withConfig({ token: sanity_api_token })` to `defineLive`, consistent with how the default branch handles it.

## 1.1.0

### Minor Changes

- 0471b72: Add streamlined draft mode support for Next.js App Router
  - New `defineEnableDraftMode` export from `initSanity()` for one-liner API route setup
  - Automatic token management - no need to pass tokens in route files
  - Draft route handler is always defined, returns helpful errors when not configured

  Example usage:

  ```tsx
  // app/api/draft/route.ts
  export { defineEnableDraftMode as GET } from "@/data/sanity/client";
  ```

## 1.0.1

### Patch Changes

- 0fb1b20: Update dependencies to latest versions
  - Update Sanity packages to latest stable versions
  - Update Next.js and React dependencies
  - Update TypeScript and build tooling dependencies
  - Fix component type definitions for improved TypeScript compatibility
  - Remove deprecated eslint configuration

## 1.0.0

### Major Changes

- ee5b6ab: Add @tinloof/sanity-next package with utilities and components for Next.js and Sanity integration
