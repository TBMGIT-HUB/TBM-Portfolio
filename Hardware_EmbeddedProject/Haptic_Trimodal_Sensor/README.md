# Haptic Trimodal Sensor — Phase 1: Bistable Haptic Cell

> **Status:** In Development (Hosted in this portfolio under `Hardware_EmbeddedProject/Haptic_Trimodal_Sensor`)

## Project Vision

This project aims to develop a **Haptic Trimodal Sensor / Feedback** system combining three sensory modalities:
1. **Pressure feedback** (bistable actuation)
2. **Vibrotactile feedback**
3. **Electrotactile feedback** *(planned next stage)*

The current module — [`Bistable_Cell/`](Bistable_Cell) — represents the **first phase** of this larger project, focusing on prototyping a 4-module **bistable haptic cell** for pressure and vibration actuation.

## Scientific Inspiration & Attribution

> **Important Note:** The bistable haptic cell architecture in [`Bistable_Cell/`](Bistable_Cell) is **inspired by and adapted from published academic research** — it is **not** an original invention created from scratch:
>
> - **Reference Paper:** Flavin et al., *Nature* **635** (2024) — [bioelastnature.pdf (Northwestern University / Rogers Group)](https://rogersgroup.northwestern.edu/files/2024/bioelastnature.pdf)

### Personal Contributions & Engineering Work

Since the published paper describes parts, fabrication parameters, and test protocols without releasing CAD files, KiCad schematics, or control firmware, my contributions focus on engineering reproduction, adaptation, and system expansion:
- **SolidWorks CAD & Molding Tooling (`Bistable_Cell/CAD_SolidWorks/`, `Bistable_Cell/Exports/`):** Parametric parts (`01_support_bobine`–`07_moule_membrane_noyau`, `Pièce9`–`Pièce19`), assemblies, SolidWorks macro (`creer_pieces_cellule.swb`), technical drawings (`plans_cellule_bistable.pdf`), and STEP/STL exports for resin 3D printing and silicone molding.
- **Material & Supply-Chain Adaptation (`Bistable_Cell/Docs/`):** Evaluating accessible substitutes for specialized lab materials.
- **Electronics & Control *(in progress)*:** Designing custom KiCad drive electronics and control firmware, then expanding toward the full **trimodal haptic sensor** system.

## Folder Structure

- `Bistable_Cell/CAD_SolidWorks/` — SolidWorks parts, assemblies, and `creer_pieces_cellule.swb`
- `Bistable_Cell/Exports/STEP/` — Neutral CAD exports (`.step`)
- `Bistable_Cell/Exports/STL/` — 3D-printable exports (`.stl`) for resin/filament prototyping and silicone molding
- `Bistable_Cell/Docs/` — `plans_cellule_bistable.pdf`, `LISEZMOI.txt`, `Cellule bistable Flavin 2024 théorie et commande(1).docx`, `recap_prototypes_haptique.md.pdf`
