## MongoDB Index Management Strategy

### Development

- **`autoIndex: true`** is enabled automatically in development
- Mongoose creates new indexes in the background when models are first used
- **No manual sync needed** for new indexes
- **Schema changes?** Restart the dev server — model recompilation happens automatically
- **Removing an index from a schema?** Run the cleanup script once (see below)

### Production

- **`autoIndex: false`** in production (automatic based on `NODE_ENV`)
- Index sync runs **once at startup** when `RUN_INDEX_SYNC=true` is set
- Connection is established eagerly (before first request) to ensure indexes are ready
- The sync is wrapped in try/catch — failures are logged but don't crash the app

### Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string | Required |
| `RUN_INDEX_SYNC` | Enable index sync on startup (production only) | `false` |

### Cleanup Script (Drop Old Indexes)

When you intentionally remove an index from a schema, run this to drop it from the database:

```bash
node scripts/cleanup-indexes.mjs
```

### A Note on This Codebase
This project was the battlefield where I learned all of the above the hard way.
The app is currently in a broken state because I nuked something in the Next.js config while experimenting — so cloning and running it won't work right now.

This README exists to capture the correct approach so I (and anyone else) never have to spend hours debugging race conditions between syncIndexes, model recompilation, and HMR ever again.
