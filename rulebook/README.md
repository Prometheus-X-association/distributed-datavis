# DS4Skills Rulebook demos for DDV

These two standalone demos show how the Distributed Data Visualizer (DDV) produces
evidence for the DS4Skills Rulebook v0.4 rules **DS4S-AI-09** and **DS4S-AI-11**.
They are built on top of DDV and do not modify its source code. Each demo includes a
compliant (PASS) case and a non-compliant (FAIL) case.

| File | Rule | What it shows |
| --- | --- | --- |
| [evidence_AI09.html](evidence_AI09.html) | DS4S-AI-09: AI transparency notice | An automated check confirms that the AI notice is present in `rules.json` and in the view rendered by DDV |
| [evidence_AI11.html](evidence_AI11.html) | DS4S-AI-11: Auditability and view reproducibility | The host stores `rules.json` and the payload as evidence. A reviewer can then regenerate the same view and verify it |

Each page is self-contained: the synthetic AI output (a skill-gap graph), the
`rules.json` configurations and the checks are written inline. All evidence files can
be downloaded from the page.

## Run

From the repository root:

```bash
npm install && npm run build
```

```bash
python3 -m http.server 8000
```

Open in a browser:

- http://localhost:8000/rulebook/evidence_AI09.html
- http://localhost:8000/rulebook/evidence_AI11.html

`npm run build` produces `dist/ptx-ddv.js`, which the pages load. D3 is loaded from its
CDN, as in the `test/` pages, so the browser needs internet access.

## DS4S-AI-09: AI transparency notice

The page runs the check automatically when it loads. The same payload is rendered
twice:

- **rules.pass.json**: the subtitle is *"AI Transparency Notice: Generated
  automatically by Headai skill-matching AI."* The result is **PASS**.
- **rules.fail.json**: the subtitle is *"Suggested courses based on current
  profile."* The result is **FAIL**, with the violation `MISSING_AI_TRANSPARENCY_NOTICE`.

The checker has two parts:

1. **Static check**: every visual in `rules.json` must have a non-empty title or
   subtitle that mentions `AI` or `artificial intelligence`.
2. **Rendered-view check**: the same rule is applied to the title and subtitle that DDV
   actually rendered in the DOM (`.visualMainTitle` and `.visualSubTitle`). This
   confirms that the end user sees the notice.

**Evidence:** the check report for each case (`report.AI-09.pass.json` and
`report.AI-09.fail.json`), `rules.pass.json`, `rules.fail.json` and
`ai_output.sample.json`.

## DS4S-AI-11: Auditability and view reproducibility

1. **Step 1, Host.** The host renders the view for the end user. It stores an evidence
   record in `localStorage` that contains the active `rules.json`, the AI output payload
   and the SHA-256 hashes of the rules, the payload and the rendered HTML/SVG.
2. **Step 2, Reviewer.** Click **Reviewer / Audit Replay**. The demo reloads the stored
   `rules.json` and payload into DDV, regenerates the view and compares:
   - the integrity of the stored rules and payload against their stored hashes
   - the hash of the regenerated view against the hash of the original view

   If both match, the result is **PASS** (`viewRegenerationVerified: true`).
3. **Fail case.** Click **Simulate tampered rules.json**. The demo removes the AI notice
   from the stored rules without updating the record, so the replay result is **FAIL**.
   Click **Reset evidence** to create a new, valid record.
4. **Offline audit.** With **Load evidence record file…**, a reviewer can replay a
   downloaded `evidence-record.json`.

**Evidence:** `evidence-record.json` (the stored `rules.json`, the payload and their
hashes), `rules.pass.json`, `ai_output.sample.json` and the replay report
(`report.AI-11.pass.json` or `report.AI-11.fail.json`).

Example replay report:

```json
{
  "buildingBlock": "Distributed Data Visualizer (DDV)",
  "rulesChecked": ["DS4S-AI-11"],
  "storedRulesArtifact": "evidence/rules.pass.json",
  "rulesIntegrityVerified": true,
  "payloadIntegrityVerified": true,
  "viewRegenerationVerified": true,
  "status": "PASS"
}
```

## Notes

- Replay the view with the same DDV version (`ddvVersion` in the record). A different
  version can render different HTML, which changes the hash of the view.
- The pages do not start with `<!DOCTYPE html>`, the same as the pages in `test/`. DDV
  v0.5.x depends on quirks mode: it sets sizes without units, and the subtitle selector
  `p.visualSubtitle` only matches the element `p.visualSubTitle` because quirks mode
  ignores case in class names.
