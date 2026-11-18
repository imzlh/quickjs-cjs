import { assert } from "./assert.js"
// #652 was about deref() throwing, not about collection timing.  The fork
// keeps a WeakRef target alive until the end of the turn (V8 and Node do the
// same), so a target with no other reference is still observable here;
// upstream quickjs clears it eagerly and expects undefined.
const ref = new WeakRef({})
const val = ref.deref() // should not throw
assert(val !== undefined)
