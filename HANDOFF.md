# 005 · Unseen mixtures

2026-12-31 · bayesian-inference · Exploratory pilot · No thesis commitment

## Is a split by ingredient mixture more informative than random row validation?

The first Student t split gave about 85% predictive coverage at nominal 90% across engines. The withheld set has 225 rows and 86 distinct mixtures. Shared model misspecification remains possible.

## Next step

Compare grouped and row splits with repeated refits and a nonlinear comparator. Unknown true coefficients prevent claims about parameter coverage.

## Developer handoff

[Experiment](http://127.0.0.1:8775/concrete/poc) · [Thesis](http://127.0.0.1:8775/concrete/thesis) · [References](http://127.0.0.1:8775/concrete/references) · [Map](http://127.0.0.1:8775/map)

Read the [research record](RESEARCH.md) for hypotheses, analysis limits, references and next tests. This exploratory pilot has no confirmed publication or deployment approval.

## Decision log

- 2026-12-31 · A supplied Bayesian research plan motivated this study. The fitted pilot is exploratory. Keep analytic results separate from finite optimization and simulation results.
- 2026-12-31 · The owner requested independent project repositories grouped by topic. Preserved this study’s original ID, evidence and limitations. The project now runs on loopback port 8775.
- 2026-12-31 · Added the Codex `setup` prompt and a guided Docker experiment. The helper checks local prerequisites, runs the analysis tests and compares 4 scenarios against the bundled pilot. The research assumptions and next study remain unchanged.
