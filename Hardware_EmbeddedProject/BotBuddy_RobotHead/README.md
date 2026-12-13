# BotBuddy — Interactive Robot Head

> **Status:** Standalone project — **In Development**  
> **Local Standalone Repository:** `BotBuddy` *(to be linked once published to GitHub)*

BotBuddy is an interactive robotic head integrating **mechanical design (SolidWorks)** and **custom embedded electronics (KiCad)**.

## Architecture & Components

- **Mechanical CAD (`CAD_SolidWorks/`):** Multi-part structural assembly (`Assemblage1.SLDASM`, `Pièce1`–`Pièce4.SLDPRT`) and BOM (`Nomenclature_tete_robot_v8.xlsx`)
- **Embedded Hardware (`Hardware_KiCad/`):**
  - **MCU:** Arduino Nano ESP32
  - **IMU / Motion:** `BMI160`
  - **Audio Input:** `INMP441` (I2S MEMS microphone)
  - **Audio Output:** `MAX98357A` (I2S Class-D amplifier)

## Repository Reference

This project is actively developed in its own dedicated repository (`BotBuddy`) rather than inside the portfolio monorepo.
