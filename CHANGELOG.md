# Changelog

## 0.40.0

- Pair the extension with CellScript 0.40.0 and Edition 2027 authoring-v18.

## 0.40.0-beta.1

- Require the authoring-v18 compiler and language server. Reject older compiler contracts before starting a session.
- Upgrade the CLI and extension together when moving from Alpha 1.

## 0.40.0-alpha.1

- Require authoring-v17 for the CLI and language server. Use explicit destruction policies and declare consume and burn separately.
- Offer resource snippets for pools and claims, with explicit export visibility.

- Use ordinary `action`, `lock` and `require` bodies in explicit Script-group policies.
- Add successor-relation and group-policy snippets with explicit Type Script, Lock and capacity rules.
- Highlight group bindings, pooled accounting, creation and retirement with the current authoring vocabulary.

## 0.33.0-alpha.2

- Align the extension package and lockfile with the 0.33.0-alpha.2 compiler.

## 0.33.0-alpha.1

- Track the 0.33.0-alpha.1 compiler and artifact checker identities.

## 0.31.0

- Align the extension with the 0.31 compiler and matching artifact checker.
- Preserve the existing source syntax, metadata schema and language-server protocol.
- Native artifacts use lowering record v9; rebuild all four bundle files together.

## 0.30.0

- Align the extension package with the 0.30 compiler and its bounded capability portfolio.
- Retain the implemented formatter, language services, ProtocolBundle builders, and typed runtime-view support.

## 0.26.0

- Aligned the extension package identity with the CellScript 0.26 compiler and
  metadata boundary.
- Documented the executable bounded-collection subset used by dynamic claim,
  atomic settlement, Cell merge, and bridge/rollup batches; unsupported
  collection shapes remain compiler-enforced fail-closed cases.
- Kept runtime selection, canonical witness-plan decoding, GroupInput and
  GroupOutput verification, and production evidence in `cellc` and the
  artifact checker rather than duplicating consensus logic in the editor.
- Refreshed the packaging toolchain to remove all reported npm dependency
  vulnerabilities without changing the extension's runtime protocol.

## 0.25.0

- Added highlighting and snippets for value generics, generic fixed arrays,
  explicit visibility, nested value patterns, labeled `break`/`continue`, and
  integer bitwise and shift operators.
- Kept LS-IDL validation, executable binding, and exact Registry lookup from
  the 0.24 line while aligning the package with the 0.25 compiler identity.
- Clarified that editor feedback and command-palette reports support authoring;
  production acceptance still belongs to the compiler, artifact checker, and
  CKB release gates.

## 0.24.0

- Added command-palette flows to validate LS-IDL, append the raw IDL SHA-256
  commitment to a CKB executable, and fetch exact IDL bytes by deployed Script
  identity.
- Added an optional Registry API setting for private or test deployments and
  documented the interface-identity trust boundary.
- Aligned the extension release identity and authoring documentation with the
  CellScript 0.24 compiler line.

## 0.22.0

- Aligned the extension package metadata with the CellScript 0.22 language
  line and its compiler-backed type, set, flow, evidence, and protocol-role
  surfaces.
- Highlight the `script::...` helpers and nested
  `verifier::btc::bip340::...` runtime-verifier namespace.
- Added TextMate and snippet coverage for typed transaction views, finite
  invariant quantifiers, source-aware bounded collections, type `validity`,
  explicit borrow regions, and concrete payload enums.
- Kept editor diagnostics, hover, completion, formatting, metadata, ProofPlan,
  and production-report commands on the canonical nested CLI tree and global
  `--json` machine-output contract.
- Documented stable `E2xxx` compiler diagnostics and LSP `codeDescription`
  links.

## 0.21.0-rc.1

- Aligned the extension package metadata with the CellScript 0.21 release
  candidate.
- Kept the editor command surface on the compiler-backed package, registry,
  builder, ABI, metadata, and production-report commands while the compiler
  adds the 0.21 CLI, MCP, receipt, ProtocolGraph, TemplateLayout, and
  aggregate-helper evidence surfaces.
- Switched builder assumptions, transaction template, and deploy plan commands
  to the canonical nested `cellc explain assumptions`, `cellc tx solve`, and
  `cellc deploy plan` forms.
- Refreshed README wording for the current 0.21 authoring surface.

## 0.20.0

- Added VS Code commands for the 0.20 action-builder workflow:
  entry-witness ABI, action build plans, TypeScript builder generation,
  package verification, registry verification, and live registry verification.
- Added extension settings for generated builder output, CKB RPC URL,
  deployment network filtering, and registry trust metadata gates.
- Aligned editor diagnostics with compiler severity so future warning-level
  diagnostics can be surfaced without being treated as hard compiler errors.
- Reflected split metadata schema versions in compiler-backed reports and
  generated-builder ABI identity.
- Clarified the extension registry boundary: editor commands verify package,
  deployment, live-cell, and trust-metadata evidence, while registry
  publish/install and cryptographic publisher-signature verification remain
  compiler/Git workflow responsibilities.
- Refreshed package metadata and README/validation coverage for the active LSP
  capability set, including workspace rename.

## 0.17.0

- Updated grammar, snippets, and README examples for the canonical
  `verification` action/lock surface and removed the legacy authoring model
  from current guidance.
- Aligned the extension release boundary with the 0.19 grammar-governance
  matrix and syntax-combo known-bug-class gate.
- Updated extension package metadata for the CellScript 0.17.0 nightly line.
- Kept the extension validation manifest aligned with the compiler and
  documentation changes inherited from the 0.16 release branch.

## 0.16.1

- Aligned documentation with the CellScript 0.16.1 release.

## 0.16.0

- Updated extension package metadata for the CellScript 0.16.0 release.
- Kept the extension aligned with `cellc --lsp` while the compiler adds the
  v0.16 assurance surface: ProofPlan soundness, builder assumptions, transaction
  template reports, deployment reports, and audit bundle metadata.
- Added active-file commands for `cellc explain-assumptions`, `solve-tx`,
  `deploy-plan`, `profile`, and `audit-bundle` so the editor command surface
  matches the 0.16 freeze tooling.
- Refreshed README wording for the current 0.16 authoring surface.
- Validated the package against the 0.16 crate version and release manifest.

## 0.15.0

- Updated extension package metadata for the CellScript 0.15.0 release.
- Corrected the documented LSP entrypoint to `cellc --lsp`.
- Aligned README feature claims with the current LSP capabilities; rename stays
  disabled until scoped workspace edits are implemented.
- Added TextMate highlighting, snippets, and validation coverage for 0.15
  identity-aware lifecycle forms, destruction-policy forms, aggregate invariant
  primitives, and kernel capability vocabulary.
- Updated lock snippets for the 0.14 lock-boundary surface:
  `protected`, `lock_args`, `witness`, and `require`.
- Added LSP completions for `lock_args`, CKB source views, witness fields,
  `env::sighash_all`, and CKB epoch/since helpers.
- Extended syntax highlighting for `source::`, `witness::`, `ckb::`, and
  nested `std::...` namespace builtins.

## 0.13.2

- Updated extension package metadata for the CellScript 0.13.2 release.
- Added release-blocking validation for stdlib lifecycle and cell metadata
  snippets: `std::lifecycle::transfer`, `std::receipt::claim`,
  `std::lifecycle::settle`, `std::cell::same_lock`,
  `std::cell::preserve_lock`, and `std::cell::preserve_capacity`.
- Highlight `std::...` namespaces as builtin support namespaces.
- Fixed the publish dry-run script so it performs a local VSIX packaging check
  with a pinned `@vscode/vsce` dependency instead of invoking an unsupported
  Marketplace publish flag.

## 0.13.0

- Updated extension package metadata for the CellScript 0.13 release.
- Added editor completion coverage for the 0.13 Vec helper surface.
- Updated TextMate grammar and snippets for the 0.13 action model:
  signature-direction outputs, `where` proof blocks, colon state transitions,
  `flow`, named output `create out = T { ... }`, and prefix source
  qualifiers (`read`, `protected`, `witness`, `lock_args`).
- Tightened extension validation so stale brace-body action snippets and
  missing 0.13 syntax keywords are release blockers.

## 0.12.0

- Replaced direct CLI diagnostics with a full LSP language server integration
  (`cellc --lsp`) using `vscode-languageclient`.
- LSP-powered features: real-time diagnostics (open/edit/save with incremental
  sync), context-aware completion, hover, go-to-definition, find-references,
  signature help, document highlight, folding ranges, selection ranges, document
  symbols, code actions, and document formatting.
- CLI-backed commands continue to work for compile, metadata, constraints,
  production report, and CKB target-profile arguments.
- Updated extension architecture: VS Code → LanguageClient → `cellc --lsp`
  → `CellScriptBackend` (tower-lsp) → in-process `LspServer`.
- Removed stale validation-mode and validation-debounce settings (diagnostics
  are now driven by the language server, not by CLI polling).
- Updated README to reflect the new LSP architecture.

## 0.11.0

- Promoted the extension from a thin syntax package to stable local editor
  tooling for CellScript authoring.
- Added compiler-backed commands for validation, scratch compilation, metadata,
  constraints, formatting, and target-profile arguments.
- Added `CellScript: Show Production Report`, which combines compiler version,
  artifact metadata, constraints, and release-audit boundary notes for the
  active `.cell` file.
- Documented the transport boundary: this extension is mature local
  compiler-backed tooling, not a standalone JSON-RPC/stdin language-server
  process.
- Added edit-time validation settings, command timeout/output limits, status
  bar feedback, command palette/context menu entries, and stricter manifest
  validation.
- Updated repository metadata to the standalone CellScript repository.

## 0.1.0

- initial CellScript VS Code language extension skeleton
- `.cell` file association
- TextMate syntax highlighting
- language configuration
- basic snippets
