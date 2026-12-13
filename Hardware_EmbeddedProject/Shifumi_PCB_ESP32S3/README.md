# Shifumi — Electronic Game & Custom PCB

> **Status:** Completed (September 2026)  
> **Dedicated Repository:** [github.com/TBMGIT-HUB/CircuitsCourses](https://github.com/TBMGIT-HUB/CircuitsCourses)

Electronic Rock–Paper–Scissors (*Shifumi*) game designed on a custom **KiCad PCB** combining an **ESP32-S3**, discrete CMOS logic ICs, an OLED screen, and a 3.3 V buck-boost power stage.

## Technical Overview

- **Microcontroller:** ESP32-S3 (game logic, countdown, pseudo-random state handling)
- **Digital Logic:** `74HC164` shift register, `74HC00` (NAND), `74HC86` (XOR)
- **Display:** `SSD1306` OLED screen (countdown & Rock / Paper / Scissors symbol display)
- **Power Regulation:** `TPS63031DSK` 3.3 V regulator with decoupling network
- **User Interface:** `START`, `END`, and 3 player choice push-buttons (`Pierre`, `Feuille`, `Ciseaux`)

## Source Files

All KiCad schematics (`.kicad_sch`), PCB layout (`.kicad_pcb`), and project files are hosted in the dedicated repository:  
👉 [TBMGIT-HUB/CircuitsCourses](https://github.com/TBMGIT-HUB/CircuitsCourses)
