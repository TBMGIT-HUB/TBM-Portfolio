# ImageFilterEngine (Python)

> **Status:** Completed (October 2026)  
> **Dedicated Repository:** [github.com/PTerribleRedactor/ImageFilterEngine](https://github.com/PTerribleRedactor/ImageFilterEngine)

A Python **image filtering and multi-layer blending engine** driven by structured JSON pipelines.

## Key Features & Stack

- **Stack:** Python 3.13+, `numpy`, `pillow`, `pydantic`, `scipy` (managed with `uv` / `pyproject.toml`)
- **JSON Pipeline Parsing (`Input.py`):** Validates layer sequences, filter stacks, and blending configuration via Pydantic models.
- **Filter Registry & Execution (`Filter.py`, `registre_filtres.py`, `external_filters/`):** Modular filter architecture supporting custom and collaborative filters.
- **Layer Composition (`Blender.py`, `main.py`):** Automatic image resizing (`resize_cover`) and sequential multi-layer blending.
- **Testing:** Functional and input validation test suites (`Functional_test.py`, `Input_test.py`, `tests_json/`).

## Source Code

Full source code, commit history, and test fixtures are hosted in the dedicated repository:  
👉 [PTerribleRedactor/ImageFilterEngine](https://github.com/PTerribleRedactor/ImageFilterEngine)
