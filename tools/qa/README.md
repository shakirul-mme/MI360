# Repeating the checks

The site needs none of the developer test dependencies. Use a separate extracted copy for developer testing. Run the following commands from the project root with Node.js 24.24.0 or a compatible version. Installing jsdom requires npm access.

    npm install --no-save --ignore-scripts jsdom@26.1.0
    node tools/qa/journey.cjs
    node tools/qa/routes.cjs
    node tools/qa/pilots.cjs
    node tools/qa/sequence.cjs
    node tools/qa/worker.cjs

The routes and pilots commands write one JSON object per case to stdout and a summary to stderr. The sequence script covers the order of the local runner actions in jsdom. It has no layout engine. Worker testing uses a simulated cache and fetch lifecycle. Run each of the 14 tools/validate-research-arena*.js files with Node for the static suite, including `node tools/validate-research-arena-quality.js` for the v79 v78-shell/v53-engine integration, readability, translation, accessibility and disclosure checks. For an RC1 comparison set the SITE environment variable to the extracted original project root before running routes.cjs or snap.cjs. Clear SITE before testing the new package.

## Optional offline rendering

The offline render uses Python, WeasyPrint 70.0, PyMuPDF 1.26.6, tinycss2 1.5.1, native font libraries and installed Bengali fonts. Use UTF-8. Output may vary with installed fonts. In the project root with no SITE override, run these commands.

    node tools/qa/snap.cjs snapshots/final
    python tools/qa/layout.py final .
    python tools/qa/navigation.py final .

To repeat RC1, use the original project for SITE, write the snapshots to snapshots/rc1 and supply rc1 and the original root as the two Python script arguments. The output is in visual2. The PNG comparison rule is in RESPONSIVE-STATIC-CHECK.md.

## Chrome runner

On Windows use run-browser-qa.bat. On other systems use python tools/qa/serve.py with Python 3. The launcher serves the project only on loopback and opens a page in the default browser. No test begins until Run checks is pressed. This runner was included for local verification and has not been executed in Chrome as part of this report.


The local Chrome runner checks the Research Launchpad practical guide, Ethical AI guidance and Bengali translation. The current v79 static suite additionally checks the ten-tab v78 shell, restored v53 question/answer engine wiring, the 10pt body-text floor, 90–120% text-size scaling, accessible keyboard tab navigation, collapsed/expanded beginner disclosures and niche-guide details. These checks do not replace manual print, touch, offline or hosted-site acceptance.


## Computational Hub Stage 1 static audit
Run `python tools/qa/computational-hub-stage1-audit.py` from the project root. It checks the bilingual computational registry, 10 category mappings, 63 software entries, software profile routes, square PNG placeholder conventions, service-worker assets, CSS/JavaScript syntax, the existing 13 Research Arena validators and the service-worker simulation. It does not replace real Chrome/device acceptance.
