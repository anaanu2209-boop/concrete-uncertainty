# Unseen mixtures · A guided experiment

**A lab wants a strength prediction for a concrete recipe it has never tested. Would you trust a model that has already seen the same mix at another curing age?**

Think of an exam where a student sees the same recipe twice with only the baking time changed. Holding out every measurement of a recipe is a harder test of transfer. Here the model has to provide a range as well as a prediction. We check how often the measured strength actually falls inside that range.

## Get it running

For [guided agent setup](#agent-instructions), open the repository locally and send **`setup`** in chat. You can also use the terminal instructions below.

1. Install [Docker Desktop](https://docs.docker.com/get-docker/) for macOS, Windows or Linux if needed. Open it and wait for the engine to start. A local Linux Docker Engine with the [Compose plugin](https://docs.docker.com/compose/install/) also works. Use Linux containers. Check `docker info` and `docker compose version`. In an agent session, reply **Docker is ready** when prompted.
2. In a terminal at the root of this clone, run `python3 tools/setup.py` with Python 3.9 or newer. On Windows use `py -3 tools/setup.py`. The helper uses the standard library. The first Docker build needs network access to fetch the base image and packages. The study data are already here.
3. Open [the working experiment](http://127.0.0.1:8775/concrete/poc) on the machine running Docker. The helper prints the active links. It checks the service, eight routes, browser assets, in-container unit tests and 4 numerical or categorical examples. The checks verify reproducibility of this snapshot. They cannot validate the scientific hypothesis.

**Docker-only route.** If host Python is unavailable, check that Docker uses a local context and port 8775 is free. Run these commands from this repository. The [Compose startup command](https://docs.docker.com/reference/cli/docker/compose/up/) waits for the health check.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Confirm [health](http://127.0.0.1:8775/health) returns `{"ok":true}`, inspect the [default JSON](http://127.0.0.1:8775/api/concrete) and run the comparisons below in your browser. Use `docker compose down` in this folder to stop this default instance.

## Your first experiment

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [All curing ages](http://127.0.0.1:8775/concrete/poc)

Use **Student t · df 5**, **90%**, **All ages**. The test contains 225 measurements from 86 unseen recipes. NUTS intervals cover 191 of 225 (84.89%). Mean-field and full-rank estimates are 85.33% and 85.78%. Select different intervals in **View** and use the slider to inspect measured and predicted strength.

### 2. [Before day 28](http://127.0.0.1:8775/concrete/poc?age=early)

Choose **Under 28 days**. For 72 observations from 36 mixes, NUTS covers 88.89%. Note the mean interval width of 23.50 MPa. Wider intervals usually make higher coverage easier.

### 3. [After day 28](http://127.0.0.1:8775/concrete/poc?age=late)

Choose **Over 28 days**. For 64 observations from 29 mixes, NUTS covers 76.56% with mean width near 23.44 MPa. All three methods cover the same fraction here. That does not imply they missed the same specimens.

### 4. [Gaussian errors, all ages](http://127.0.0.1:8775/concrete/poc?family=normal)

Reset and select **Gaussian** errors. Overall NUTS coverage becomes 84.44%. Would another inference algorithm alone solve the age pattern? The displayed split cannot settle this.

### Make the comparison reproducible

Use **View** to change the chart and the slider to inspect one position at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

## Under the hood

### Keep a recipe together

The 1,030 UCI measurements have seven ingredient quantities and a curing age. Exact equality of the seven quantities defines 428 recipe groups. Seed 914 holds out 86 groups. Log age and standardized predictors enter a linear model. Estimate scaling on training data only. Independent standard normal priors cover standardized coefficients and log scale. The Student t and Gaussian alternatives each assume a common residual scale.

A predictive interval must allow both parameter uncertainty and new residual noise. The analysis uses 4,000 predictive draws and shares residual draws within a likelihood across inference methods. The No-U-Turn Sampler (NUTS) estimates a posterior via sampling. The two variational alternatives approximate it with Gaussian families.

### Separate systematic error from sampling noise

The observed coverage is a fraction of rows. Recipe clusters are the uncertainty units because repeated ages of the same mix can fail together. The conditional NUTS coverage standard error for late ages is about 11 percentage points. The age groups may share recipes, and the uncertainty calculation omits the choice of split and refitting variability. The pattern warrants investigation. It cannot certify strength, make a safety decision or establish a superior method.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. `bayes/concrete.py` defines the split, transformations and predictive draws. `concrete` in `lab.py` filters the saved predictions by age, computes coverage, clustered standard errors, bias and root mean squared error. Changing the age view never refits the model. The graph sorts by observed strength for display.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](README.md#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

An MSc could compare row splits with recipe splits at matched test sizes, refitting both linear and nonlinear models. Test whether the apparent advantage of row validation exceeds variation among inference engines by at least three coverage points. The current pilot contains no row-split comparator. A PhD could use independent laboratories to study how measurement practices and recipe ranges change calibration.

## Read the evidence

- **C1** · I.-C. Yeh · UCI, 1998. [Concrete Compressive Strength](https://doi.org/10.24432/C5PK67). CC BY 4.0. Transformed inputs, group splits and predictions derived locally.
- **C3** · Roberts et al. · Ecography 2017. [Cross-validation strategies for structured data](https://doi.org/10.1111/ecog.02881). Motivates grouping, not concrete-specific validation.
- **C4** · Kucukelbir et al. · JMLR 2017. [Automatic Differentiation Variational Inference](https://jmlr.org/papers/v18/16-107.html). Gaussian ADVI and unconstrained parameterizations.

The [full research record](RESEARCH.md) covers the evidence review, assumptions, proposed thesis and references. [HANDOFF.md](HANDOFF.md) records decisions and open questions. From the running application use [Idea](http://127.0.0.1:8775/concrete/idea), [Working POC](http://127.0.0.1:8775/concrete/poc), [Thesis proposal](http://127.0.0.1:8775/concrete/thesis), [References](http://127.0.0.1:8775/concrete/references), [Knowledge](http://127.0.0.1:8775/concrete/knowledge), [Future work](http://127.0.0.1:8775/concrete/future) and the [Knowledge map](http://127.0.0.1:8775/map). Use **Print / save PDF** on a reading page to take a section offline.

## Return tomorrow or troubleshoot

| Goal | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Start or rebuild | `python3 tools/setup.py` |
| Test a running instance | `python3 tools/setup.py --verify` |
| Stop this instance | `python3 tools/setup.py --stop` |
| Test the guide without Docker | `python3 -m unittest tools.test_setup -v` |

If a different checkout or program owns the default port, leave it running. Use `python3 tools/setup.py --port 18775` and open [this alternate link](http://127.0.0.1:18775/concrete/poc). Substitute 18775 for 8775 in the other URLs and include `--port 18775` on subsequent commands, including `--stop`. This gives the second checkout its own Compose project.

If Docker is unreachable, check `docker context show` and `docker info` in your terminal. A sandbox denial can require local tool approval even with Docker running. A permissions issue on a managed computer may require its administrator. Keep credentials private. For a default-port startup failure inspect `docker compose ps` and `docker compose logs --tail 60 app`. For an alternate port use the same project name with the suffix, for example `docker compose -p anushka-005-concrete-p18775 logs --tail 60 app`. Verify network access if the image build cannot pull packages. Avoid deleting unrelated images or containers.

## Agent instructions

Open the folder containing `compose.yaml` as a local project. Send **`setup`** as your entire chat message. Each entry below points to the same [shared instructions](AGENTS.md). This guide supplies the project-specific commands, example results and research interpretation.

| Client | Project file | How it reaches the guide |
| --- | --- | --- |
| Codex | [AGENTS.md](AGENTS.md) | Reads the project instructions directly |
| [Claude Code](https://code.claude.com/docs/en/memory) | [CLAUDE.md](CLAUDE.md) | Imports the shared instructions with `@AGENTS.md` |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | [GEMINI.md](GEMINI.md) | Imports the shared instructions with `@./AGENTS.md` |
| [Cursor](https://cursor.com/docs/context/rules) | [setup.mdc](.cursor/rules/setup.mdc) | An always-applied project rule recognises the chat request |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | [copilot-instructions.md](.github/copilot-instructions.md) | Repository instructions direct an agent to this guide |

For optional [model and effort routing](README.md#choose-a-model-and-effort-for-each-task), send `router on` before your next task and `router off` when finished. Keep the hidden `.agents`, `.codex`, `.cursor` and `.github` directories when moving the project.

Start a fresh session after updating. If automatic instructions are disabled or the shortcut is missed, paste this request.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

If asked to install or start Docker, do so on the computer that will run the app and reply **Docker is ready** in the same chat. A remote session's loopback address belongs to that remote environment. For a local launch without agent access, follow the [manual quick start](README.md#manual-quick-start).
