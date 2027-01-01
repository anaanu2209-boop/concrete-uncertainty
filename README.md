# Unseen mixtures

If the inference engines agree, are their strength intervals reliable on previously unseen concrete mixes?

**New here?** Open this clone in Codex and type **`setup`**. You’ll get an explanation in plain language, a technical research walkthrough, Docker checks and a guided experiment. For a terminal start run `python3 tools/setup.py` or follow the [step-by-step guide](SETUP.md).

**005 · bayesian-inference · Exploratory pilot**

Grouped holdout · UCI Concrete · 1,030 tests

[Research and references](RESEARCH.md) · [Decisions and next steps](HANDOFF.md) · [Data provenance](data/README.md)

## Run this project

From this directory, run the following with Docker Compose v2. The first build needs the pinned base image and Python packages. The experiment runs locally from the bundled snapshot.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Open [the idea](http://127.0.0.1:8775/concrete/idea) or [the working experiment](http://127.0.0.1:8775/concrete/poc). Browse [the thesis](http://127.0.0.1:8775/concrete/thesis), [references](http://127.0.0.1:8775/concrete/references), [methods](http://127.0.0.1:8775/concrete/knowledge), [future work](http://127.0.0.1:8775/concrete/future) and [knowledge map](http://127.0.0.1:8775/map). Change a control to update the URL, then export JSON or CSV. The service binds to 127.0.0.1 on port 8775. Stop this project with `docker compose down`.

## Verify and maintain

- Run `python3 -B -m unittest -v` from this directory for the standard-library tests. The image also runs the tests at build time. The target runtime is Python 3.12.
- For optional browser checks use Node 22 and Chrome. Run `npm install --ignore-scripts` followed by `npm test` with the app running. These checks exercise both viewport sizes, routing, plots, reset and downloads.
- [lab.py](lab.py) and [server.py](server.py) implement the bounded read-only API. Check [health](http://127.0.0.1:8775/health) and [default JSON](http://127.0.0.1:8775/api/concrete). The UI, plots and study text live in [public/app.js](public/app.js). No separate web server or package installation is needed for the UI.
- The GitHub Actions workflow builds and tests this directory alone. Git hosting is optional. Review source terms, scientific claims and licensing before publishing. This package grants no new license to third-party data.

## Reproduce the analysis

Use a disposable copy for regeneration. The scripts can replace the supplied results. Preserve the starting snapshot and record software versions, seeds and differences before adopting a new dataset.

The original macOS arm64 run used Python 3.12, PyMC 5.24.0 and ArviZ 0.21.0. Use the pinned direct dependencies and record the resolved environment. Timing includes setup and may reflect overlapping work. The concrete generator downloads the public UCI workbook. Its hash and transformation are recorded in the data notes.

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install -r bayes/requirements.txt
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 VECLIB_MAXIMUM_THREADS=1
.venv/bin/python bayes/concrete.py
.venv/bin/python bayes/traces.py
```

The files in `bayes/raw/` preserve the draws and VI losses for this study. The display uses every fifth first-coordinate draw and 100-step loss averages. Diagnostics use full chains. Inspect optimizer sensitivity and numerical warnings on each new platform.
