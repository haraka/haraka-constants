import { constants as fs } from 'node:fs'

/** Continue and let other plugins handle the hook. The default. */
export const CONT = 900
export const STOP = 901
/** Reject with a 5xx error. */
export const DENY = 902
/** Reject with a 4xx error. */
export const DENYSOFT = 903
/** Reject with a 5xx error and immediately disconnect. */
export const DENYDISCONNECT = 904
/** Immediately disconnect. */
export const DISCONNECT = 905
/** Accept; no further plugins on the hook run, except on `connect_init` and `disconnect`. */
export const OK = 906
/** On `unrecognized_command`, run the hook named in the message instead. */
export const NEXT_HOOK = 907
export const DELAY = 908
/** Reject with a 4xx error and immediately disconnect. */
export const DENYSOFTDISCONNECT = 909

/** `fs` open flags that create a file for writing, failing if it exists. */
export const WRITE_EXCL = fs.O_CREAT | fs.O_TRUNC | fs.O_WRONLY | fs.O_EXCL

export {
  CONT as cont,
  STOP as stop,
  DENY as deny,
  DENYSOFT as denysoft,
  DENYDISCONNECT as denydisconnect,
  DISCONNECT as disconnect,
  OK as ok,
  NEXT_HOOK as next_hook,
  DELAY as delay,
  DENYSOFTDISCONNECT as denysoftdisconnect,
  WRITE_EXCL as write_excl,
}

const codes = {
  CONT,
  STOP,
  DENY,
  DENYSOFT,
  DENYDISCONNECT,
  DISCONNECT,
  OK,
  NEXT_HOOK,
  DELAY,
  DENYSOFTDISCONNECT,
  WRITE_EXCL,
}

// an object, not a Map: callers may pass the code as a string, e.g. translate('902')
const names = Object.assign(
  Object.create(null),
  Object.fromEntries(Object.entries(codes).map(([name, value]) => [value, name])),
)

/**
 * Copy the uppercase constants (`CONT` … `WRITE_EXCL`) onto `object`.
 * Exported as `import`.
 *
 * @param {object} object
 * @returns {void}
 */
function importTo(object) {
  Object.assign(object, codes)
}
export { importTo as import }

/**
 * The name of a constant, e.g. `translate(902)` is `'DENY'`.
 *
 * @param {number | string} value
 * @returns {string} The uppercase name, or `'UNKNOWN'`.
 */
export function translate(value) {
  return names[value] ?? 'UNKNOWN'
}

/** Connection state machine identifiers, each also under a `STATE_` name. */
export const connection = {
  state: {
    CMD: 1,
    LOOP: 2,
    DATA: 3,
    PAUSE: 4,
    PAUSE_SMTP: 5,
    PAUSE_DATA: 6,
    DISCONNECTING: 99,
    DISCONNECTED: 100,
    STATE_CMD: 1,
    STATE_LOOP: 2,
    STATE_DATA: 3,
    STATE_PAUSE: 4,
    STATE_PAUSE_SMTP: 5,
    STATE_PAUSE_DATA: 6,
    STATE_DISCONNECTING: 99,
    STATE_DISCONNECTED: 100,
  },
}
