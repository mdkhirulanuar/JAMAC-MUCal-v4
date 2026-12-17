# MU Validate Pro v4.4 — Excel Validation Edition

Owner: JAMAC Metering Sdn. Bhd.
Application Developer: Mohd Khirul Anuar

## Scope and operation

Open the Excel Validation mode on the application homepage. Select up to 20 completed JM-LR-033 XLSX workbooks (maximum 20 MB per file). Validation starts automatically. Save/recalculate in Excel before selection. The module is a client-side, read-only checker. Original files and manual-mode storage are not modified. It processes files in memory without a server or external JavaScript dependency. Retain exported reports securely; they contain source data.

Supported profile: JM-LR-033 working-standard internal calibration, energy worksheets +P, -P, +Q and -Q, columns E:AW, ten readings per populated point. Blank unused points are excluded. Input validation does not establish completeness of the planned test program.

## Approved model reproduced

The laboratory's assignment of nominal ν₂ = 60 was confirmed by the Product Owner. The technical record reference must be retained by the laboratory. kcert = 2, independent repeatability, deterministic correction, resolution, historical drift, temperature, root-sum-of-squares, Welch–Satterthwaite, the controlled Student-t lookup convention, and upward rounding to three decimal places are retained. The JM-LR-033 internal profile does not apply a CMC floor. This is distinct from the existing manual v4.3 engine's CMC reporting check. Do not use this internal profile as a substitute for applicable accredited certificate reporting controls.

## Acceptance and result interpretation

- PASS: all populated points agree for checked cached intermediate/final values, mapped formula paths, and checked Student-t values.
- FAIL: a checked numerical or mapped formula discrepancy exists.
- REVIEW REQUIRED: missing or invalid source values, unsupported file/layout, no populated points, or another issue requiring review.
- Numeric tolerance: maximum of 1e-12 absolute and 1e-9 relative in the workbook's numerical units; text compared directly.
- Formula checks include mapped shared-formula references, principal calculation and summary formula paths, common uncertainty formula paths, selected coverage-factor links and mapped Student-t table values.
- Click View for a 15-step manual trail, source cells and numerical comparisons. CSV contains point-level results; the complete JSON report includes file-level issues and detailed checks. Print/PDF includes all point rows and the selected manual trace.
- File SHA-256 is available in a secure browser context. A missing fingerprint is explicitly identified.
- Reviewer, approver and approval-reference fields are editable record annotations; they are not authentication, electronic signatures or approval of the software.

## Validation boundary

Independent numerical agreement and mapped formula checks do not establish correctness of every Excel formula or certify the technical model, traceability, scope completeness, or suitability for every possible input. Cached Excel values are read, not recalculated by an Excel-compatible formula engine. Nonstandard formulas/layouts require review. The software is not an accreditation authority and does not issue formal authorization for operational use. Use controlled software validation, source certificate verification, review and release records under the laboratory management system.

## Test coverage

Local Chromium tests of the release module included five representative completed workbooks, altered formula with unchanged cache, changed cached MU, missing reading, corrupt workbook, manual calculation trail, CSV/JSON export and mobile-width page overflow. The actual laboratory workbooks and extracted records are not included in this public repository. The CI workflow runs the existing manual-engine regression tests and synthetic module regression tests. HTTPS fingerprint operation and other browser/device combinations require verification in the deployment environment.

## Change control

Do not alter the approved calculation convention, mapped cells, acceptance limits, or reporting rules without impact assessment, documented approval and revalidation. The original manual calculation engine and data storage remain unchanged.
