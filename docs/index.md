---
layout: home

hero:
  name: DoryDB
  text: An event store for the browser
  tagline: It remembers everything, until the browser makes it forget. But it just keeps swimming.
  image:
    src: /logo/dorydb-transparent.svg
    alt: DoryDB logo, a forgetful fish whose body is a database cylinder
  actions:
    - theme: brand
      text: Why DoryDB?
      link: /guide/why-dorydb
    - theme: alt
      text: View on GitHub
      link: https://github.com/dorydb/dorydb

features:
  - title: Event sourcing in IndexedDB
    details: Record what happened in an append-only log and rebuild state by replaying it, right in the browser.
  - title: Dynamic Consistency Boundaries
    details: One globally sequenced log of tagged events. Queries define the consistency boundary of each decision.
  - title: Built to forget gracefully
    details: Browsers may evict IndexedDB data. DoryDB notices when its memory is gone and keeps swimming.
---

::: warning Early development
DoryDB is not ready to use yet. The package on npm is a placeholder.
:::
