# Unseen mixtures · Research record

If the inference engines agree, are their strength intervals reliable on previously unseen concrete mixes?

## Knowledge map

- [Evidence](http://127.0.0.1:8775/concrete/references) — UCI strength observations
- [Method](http://127.0.0.1:8775/concrete/knowledge) — Bayesian predictive regression
- [Experiment](http://127.0.0.1:8775/concrete/poc) — Hold out whole mixtures
- [Decision](http://127.0.0.1:8775/concrete/idea) — Compare coverage against width
- [Test](http://127.0.0.1:8775/concrete/thesis) — External validation by mixture
- [Remaining gap](http://127.0.0.1:8775/concrete/future) — New laboratories and mix families

## Idea

### The cost of an easy split

Different curing ages can share a recipe. Holding out rows at random could let a model see a version of its test mix. We hold out whole ingredient combinations and ask how the predictive bands behave on them [C1, C3].

### Pilot result

For the first Student-t VI run, 90% intervals covered about 85.3% of held-out rows with mean field and 85.8% with full rank. NUTS covered 84.9%. Similar results across engines can coexist with poor absolute calibration. Uncertainty is substantial and the ordering is not conclusive.

### What to investigate

The data are nonlinear [C2]. Distinguish a shared model problem from inference error by changing the likelihood and checking the age slices. This is an educational stress test, never a structural design, quality certification or safety tool.

## Thesis proposal

### MSc · Does recipe overlap hide predictive error?

Hypothesis: the optimism of row-level validation compared with held-out recipes exceeds the variation among engines by at least three coverage points. The row-level comparator is future work. Use matched test sizes and disclose differing prediction tasks.

### Design

Repeat grouped and row splits with training-only preprocessing. Compare Student t, normal and nonlinear models under identical preprocessing within each split. Use mixture-level resampling, refit pipelines, and report width, calibration, RMSE and interval score. Define a minimum number of independent groups by simulation. Repeated splits are not independent experiments.

### PhD · Transport across laboratories

Assess uncertainty under unseen composition ranges and laboratory effects using a second source with reliable batch identifiers. Compare hierarchical and flexible regressions. Exclude unsupported extrapolations. Establish an external audit protocol before testing claims.

## Methods and assumptions

### Split and preprocessing

UCI Concrete [C1] has seven ingredient columns plus age. Group by exact equality of the seven ingredient quantities. Seed 914 assigns 86 of 428 groups to test, giving 225 test rows. Log age and standardize predictors and strength using training means and standard deviations. Exact equality cannot detect nearly identical mixes or common laboratories.

### Model

Independent standard normal priors on the standardized intercept, eight slopes and log scale. Compare Student t errors with five degrees of freedom to Gaussian errors. Both use a single residual scale. Predicted mean uses the fitted linear predictor. Intervals include fresh residual noise.

### Uncertainty

Use 4,000 predictive draws with shared residual draws across engines within likelihood. The reported SE uses the finite-cluster corrected sum of squared group residual totals for mean row coverage, conditional on the fitted split. It excludes training, split and Monte Carlo uncertainty. Age slices may share groups.

### Interpretation

Bias is mean prediction minus observed strength. Units are MPa. Unknown true coefficients prevent a real-data parameter coverage calculation. The holdout is exploratory after interactive inspection.

### Shared PyMC protocol

Two independent stochastic seeds per VI family. Each gets 15,000 Adam steps at 0.006 with four objective samples per step. Initial and final loss windows contain 500 steps. A fixed budget does not certify convergence. NUTS uses four sequential chains with 700 warmup and 1,000 retained draws each. The display thins traces only. Timings include possible compilation and exclude downstream summaries.

### Screening rule

Flag any divergence, depth 10 hit, BFMI below 0.3, rank R-hat at least 1.01 or bulk or tail ESS below 400. Report the maximum coefficient mean MCSE. These diagnostics cannot rule out every failure or certify precision of a specific tail.

## Future work

### 01 · Check the model

Add prior predictive and residual checks for nonlinear age and changing variance. Report implausible simulated outcomes rather than silently truncating them.

### 02 · Stress-test splitting

Compare exact grouping with prespecified ingredient tolerances, repeated splits and a hidden external source. Check whether recipe overlap drives apparent improvements.

### 03 · Research release

Report all results, failed fits and preprocessing details. Request independent statistical and domain review. No automatic material acceptance decisions.

## Evidence review · 2026-12-31

Plan §11. [Yeh, UCI](https://doi.org/10.24432/C5PK67), [structured validation](https://doi.org/10.1111/ecog.02881)

Hold out all ages of the same formula. The first split has 225 observations from 86 unseen formulas. Predictive calibration is different from parameter coverage.

The design came from a private research plan. The formulas and results here can be assessed without that document.

Targeted search, 31 December 2026. Queries included the following exact strings. We screened primary records, abstracts, repository metadata and methods documentation for relevance and contradictory findings. This is not a systematic review. Full-text quality appraisal, forward citations and a new novelty search are required before manuscript submission.

- Bayesian variational inference posterior benchmarks posteriorDB automated evaluation VI Welandawe fooling
- site:archive.ics.uci.edu 165 concrete compressive strength 1030

This targeted review is preliminary. Repeat the literature search, document exclusions and confirm data rights before claiming novelty or preparing a submission.

## References

- **C1** · I.-C. Yeh · UCI, 1998. [Concrete Compressive Strength](https://doi.org/10.24432/C5PK67). CC BY 4.0. Transformed inputs, group splits and predictions derived locally.
- **C2** · I.-C. Yeh · Cement and Concrete Research, 1998. [Modeling of strength of high-performance concrete using artificial neural networks](https://www.sciencedirect.com/science/article/pii/S0008884698001653). Motivation for a nonlinear comparator.
- **C3** · Roberts et al. · Ecography 2017. [Cross-validation strategies for structured data](https://doi.org/10.1111/ecog.02881). Motivates grouping, not concrete-specific validation.
- **C4** · Kucukelbir et al. · JMLR 2017. [Automatic Differentiation Variational Inference](https://jmlr.org/papers/v18/16-107.html). Gaussian ADVI and unconstrained parameterizations.
- **C5** · Hoffman & Gelman · JMLR 2014. [The No-U-Turn Sampler](https://jmlr.org/papers/v15/hoffman14a.html). How Hamiltonian trajectory lengths adapt.
- **C6** · Vehtari et al. · Bayesian Analysis 2021. [Rank-normalization, folding, and localization](https://doi.org/10.1214/20-BA1221). Rank R-hat, ESS and practical convergence checks.
