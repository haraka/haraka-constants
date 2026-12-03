# Changelog

The format is based on [Keep a Changelog](https://keepachangelog.com/).

### Unreleased

### [2.0.0] - 2026-12-02

- change: publish as @haraka/constants
- change: convert to ESM, require Node 24+
- change: exports map; no deep imports
- feat: .d.ts generated from JSDoc
- doc(README): show the ESM import

### [1.0.8] - 2026-05-26

- change: replace deprecated `node:constants` with `node:fs` constants
- change: engines.node: `>= 6` -> `>= 18`
- change: test runner is now node:test
- docs: correct `import()` example; document write_excl and connection.state

### [1.0.7] 2024-05-08

- populate [files] in package.json.
- dep: eslint-plugin-haraka -> @haraka/eslint-config

[1.0.6]: https://github.com/haraka/haraka-constants/releases/tag/v1.0.6
[1.0.7]: https://github.com/haraka/haraka-constants/releases/tag/v1.0.7
[1.0.8]: https://github.com/haraka/haraka-constants/releases/tag/v1.0.8
[2.0.0]: https://github.com/haraka/haraka-constants/releases/tag/v2.0.0
