/* TLA of its own plus a dependency on an ancestor that already finished */
await Promise.resolve();
import { parent } from "./fixture_async_sync_parent.js";
export const value = parent + 1;
