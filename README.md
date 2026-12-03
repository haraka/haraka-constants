[![Build Status][ci-img]][ci-url]
[![Coverage Status][cov-img]][cov-url]
[![Code Climate][clim-img]][clim-url]

# @haraka/constants

Haraka constants. Exports the following SMTP result constants used throughout Haraka:

    CONT: 900,
    STOP: 901,
    DENY: 902,
    DENYSOFT: 903,
    DENYDISCONNECT: 904,
    DISCONNECT: 905,
    OK: 906,
    NEXT_HOOK: 907,
    DELAY: 908,
    DENYSOFTDISCONNECT: 909

Each constant is exported in both lowercase (`cont`) and uppercase (`CONT`) form.

## write_excl

A bitmask of `fs` open flags (`O_CREAT | O_TRUNC | O_WRONLY | O_EXCL`) suitable for opening a file write-exclusively — fails if the file already exists.

## connection.state

Numeric identifiers for the connection state machine. Available under both bare and `STATE_`-prefixed names:

    CMD / STATE_CMD: 1,
    LOOP / STATE_LOOP: 2,
    DATA / STATE_DATA: 3,
    PAUSE / STATE_PAUSE: 4,
    PAUSE_SMTP / STATE_PAUSE_SMTP: 5,
    PAUSE_DATA / STATE_PAUSE_DATA: 6,
    DISCONNECTING / STATE_DISCONNECTING: 99,
    DISCONNECTED / STATE_DISCONNECTED: 100

# Usage

```js
import * as constants from '@haraka/constants'
// or: import { DENY, OK, translate } from '@haraka/constants'
```

The package is ESM and requires Node 24+. CommonJS code can still `require('@haraka/constants')`.

# Exported Functions

## import

Populates an object with the uppercase constants.

```js
const myObj = {}
constants.import(myObj)

// myObj.CONT === 900
```

## translate

Converts a numeric constant to its string representation.

```js
constants.translate(900) // 'CONT'
```

[ci-img]: https://github.com/haraka/haraka-constants/actions/workflows/ci.yml/badge.svg
[ci-url]: https://github.com/haraka/haraka-constants/actions/workflows/ci.yml
[cov-img]: https://codecov.io/github/haraka/haraka-constants/coverage.svg
[cov-url]: https://codecov.io/github/haraka/haraka-constants?branch=master
[clim-img]: https://codeclimate.com/github/haraka/haraka-constants/badges/gpa.svg
[clim-url]: https://codeclimate.com/github/haraka/haraka-constants
