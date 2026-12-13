# Prey / Predator Ecosystem Simulation (Unity / C#)

> **Status:** Completed (November 2026)  
> **Dedicated Repository:** [github.com/TBMGIT-HUB/WorkShop3_CompScie_Unity](https://github.com/TBMGIT-HUB/WorkShop3_CompScie_Unity)

Interactive 3D **multi-agent Prey/Predator ecosystem simulation** built with **Unity** and **C#**.

## Implemented Systems (`Assets/Scripts/`)

- **Agents & Behaviors:** Sheep (`SheepBehaviour.cs`), Wolves (`WolfBehaviour.cs`, `WolfFleeState.cs`), Grass growth (`GrassBehaviour.cs`, `GrasseField.cs`), shared agent & animation logic (`AgentBehaviour.cs`, `AgentAnimation.cs`, `TypeBehaviour.cs`), and an interactive **Farmer** (`FarmerController.cs`).
- **Simulation & HUD:** Global simulation loop (`Simulation.cs`), variable time-scale controller (`SimulationSpeed.cs`, keys `1`–`4` for `×1` to `×8`), free camera (`FreeCamera.cs`, `FreeCameraHUD.cs`), and real-time population graph (`PopulationPlot.cs` via `F2`).

## Source Code

Full Unity project, scenes, prefabs, and C# scripts are hosted in the dedicated repository:  
👉 [TBMGIT-HUB/WorkShop3_CompScie_Unity](https://github.com/TBMGIT-HUB/WorkShop3_CompScie_Unity)
