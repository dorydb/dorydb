<p align="center">
  <img src="public/logo/dorydb-transparent.svg" alt="DoryDB logo: a forgetful fish whose body is a database cylinder" width="360">
</p>

<h1 align="center">DoryDB</h1>

<p align="center">
  An event store for the browser, built on IndexedDB.<br>
  <em>It remembers everything, until the browser makes it forget. But it just keeps swimming.</em>
</p>

---

> [!WARNING]
> DoryDB is in early development. The package on npm is a placeholder, and nothing here is ready to use yet.

## Why DoryDB?

DoryDB stores your application's history as an append-only log of events in the browser's IndexedDB. Instead of overwriting state, you record what happened and rebuild state by replaying the log, the way event sourcing works on the server.

DoryDB implements [Dynamic Consistency Boundaries](https://dcb.events/) (DCB). Instead of splitting events into one stream per aggregate, it keeps a single, globally sequenced log and tags each event with the entities it affects, so one event can concern a course and a student at once. Queries on event types and tags define the consistency boundary of each decision, and they may span tags as the situation demands. When you append, you pass the same query and the position of the last event you saw, and the store rejects the write if a matching event arrived in the meantime. That gives you consistency exactly where a decision needs it, without sagas or compensating events.

Browsers may evict IndexedDB data when storage runs low or a user clears site data. DoryDB treats that as a fact of life, not an edge case. Like its namesake, it can wake up with no memory, and it is designed to notice that and keep swimming.

### Planned features

- A single, globally sequenced event log in IndexedDB, with tagged events
- Reading events by type and tag
- Conditional appends that fail when a matching event was added since the given position
- Rebuilding state by replaying events
- Subscribing to new events as they are appended
- Detecting when the browser has evicted stored data

## Installation

```sh
npm install dorydb
```

## License

DoryDB is licensed under the [Apache License 2.0](LICENSE).
