# Fastener Straight-Pull Calculator App

This is a self-contained browser app generated from the workbook:

`Fastener_Lifting_Capacity_Calculator_rev.2_added_imperial_sizes.xlsx`

## How to use

Open `index.html` in a web browser.

The app has one unified screen with a Metric / Inch-series selector instead of separate calculators. Results are shown primarily as kg equivalent, with kN/lbf retained as force references.

## What is visible to the user

- Unit system
- Fastener size
- Fastener class/grade
- Tapped material
- Thread engagement length
- Engagement efficiency
- Safety factor
- Additional derating
- Estimated allowable straight-pull load, shown primarily as kg equivalent
- Force equivalent in kN and lbf
- Governing limit
- Governing capacity, bolt proof load, and thread strip load shown as kg equivalent
- Collapsible details

The full library table is embedded in `app.js` but is not displayed in the app UI.

## Important limitation

This is an engineering screening calculator only. It is not a certified lifting-point or WLL rating tool.
It assumes pure axial tension, no side load, no bending, no shock loading, and known material/fastener conditions.

## Calculation basis

Metric:
- Bolt proof load = tensile stress area × proof stress
- Thread shear area = 0.5 × π × mean shear diameter × effective engagement
- Material shear yield ≈ 0.577 × material yield strength

Inch-series:
- Bolt proof load = tensile stress area × proof stress in ksi × 1000
- Thread shear area = 0.5 × π × mean shear diameter × effective engagement
- Material shear yield ≈ 0.577 × material yield strength × 145.0377 psi/MPa

For both:
- Governing capacity = lower of bolt proof load and internal thread strip load
- Allowable load = governing capacity ÷ safety factor × additional derating

## Result unit display

The main result and supporting capacity result cards show kg equivalent. The app still calculates force internally and displays kN/lbf as secondary references because the underlying engineering calculation is force-based.


## Included icon

This package now includes `app-icon.png` and `manifest.json` so the app has a dedicated icon for the browser tab and install/use as a web app.
