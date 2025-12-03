# Polaron Technical Pairing Exercise

## Background

The aim of this exercise is to build a small React + TypeScript web application that allows viewing and inspecting _analysis results_ performed on some images containing particles.

Each analysis contains basic metadata (id, name, optional description), and one of two kinds of results:

- `volume_fraction`: A single numeric value between 0 and 1, representing the percentage of pixels that are particles.
- `particle_size`: An array of numeric values representing the size of a list of particles.

A JSON file (analyses.json) containing several example analyses is included with this exercise.

The goal is to implement a simple UI to load, filter, and inspect these analyses.

## Tasks

### 1. Load and display analyses

Drop the `analyses.json` and `fetchAnalyses.ts` into your React project. The `fetchAnalyses.ts` file exports a `fetchAnalyses()` function you can call to load the data.

Create a web application that loads the analyses provided via the `fetchAnalyses()` helper.

Show a loading indicator while the data is being loaded. If loading fails, show an error message.

Once loaded, display the list of analyses by name.

### 2. Filter analyses by name

Add a text input to filter analyses by name (case-insensitive).

If no analyses match the filter, show a clear message (e.g. “No analyses found”).

### 3. Select an analysis to view details

Allow the user to select an analysis from the list.

The detail view should display:

- The analysis name
- The description, if present (otherwise show a placeholder)
- A human readable label for the analysis type (e.g. “Volume fraction”, “Particle size”)
- The results, formatted according to their type (see Task 4)

### 4. Display numeric results

Display the numeric results differently depending on the analysis type.

- `volume_fraction`: Display the single numeric value as a percentage, formatted to a reasonable number of decimal places.
- `particle_size`: Compute and display the arithmetic mean and standard deviation of the array of results.

Standard deviation for a dataset `[x_1, x_2, ..., x_n]` is defined as:

```
  std = sqrt( sum (x_i − mean)² / n )
```
