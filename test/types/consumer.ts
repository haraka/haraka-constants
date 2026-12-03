import * as constants from '@haraka/constants'
import {
  CONT,
  DENY,
  OK,
  WRITE_EXCL,
  connection,
  deny,
  translate,
} from '@haraka/constants'

const deny5xx: 902 = DENY
const alias: typeof DENY = deny
const ok: 906 = constants.OK
const cont: 900 = CONT
const flags: number = WRITE_EXCL
const name: string = translate(OK)
const cmd: number = connection.state.CMD
const stateCmd: number = connection.state.STATE_CMD

const sandbox = {}
constants.import(sandbox)
// @ts-expect-error import() takes an object
constants.import('global')
const fromString: string = translate('902')
// @ts-expect-error translate() takes a code, not an object
translate({})
// @ts-expect-error constants are read-only
constants.OK = 1

export type Unused = [
  typeof fromString,
  typeof deny5xx,
  typeof alias,
  typeof ok,
  typeof cont,
  typeof flags,
  typeof name,
  typeof cmd,
  typeof stateCmd,
]
