# EcoSync - Smart Waste Management System with ML

## Overview
EcoSync is a full-stack municipal waste management and route optimization platform powered by Machine Learning (Random Forest fill prediction). It provides city officials and sanitation supervisors with a live operational command center to track fill levels, predict overflows, optimize collection truck routes, ingest bulk CSV data, and generate compliance reports.

## Core Features Implemented (Phase 1 UI-First Build)
1. **City Live Map & Operations Command Center**:
   - Interactive GIS map representation of 20 municipal waste bins across 4 zones (North, South, East, West).
   - Color-coded status markers (Green for Normal, Amber for Warning, Rose for Critical >75%).
   - Live telemetry hover cards and bin action triggers.

2. **Bin Data Management & CSV Ingestion**:
   - Comprehensive sortable & searchable table of all waste bins.
   - Bulk CSV upload modal for ingesting sensor telemetry.
   - Modal to register new IoT bins with capacity, GPS coordinates, and zones.
   - One-click bin collection reset.

3. **ML-Based Fill-Level Prediction (Random Forest)**:
   - ML model overview dashboard displaying R² accuracy (94.8%), feature importance, and training dataset metrics.
   - Real-time simulation of Random Forest fill forecasting.
   - Days-until-full ranking table to prioritize maintenance schedules.

4. **Route Optimization (TSP / Dijkstra)**:
   - Traveling Salesman / Genetic algorithm route generator for near-full bins.
   - Distance saved (14.2 km), fuel saved (6.8 Litres), CO2 reduction (18.5 kg), and efficiency gain (34.6%).
   - Stop-by-stop navigation sequence dispatchable to driver tablets.

5. **Analytics, Charts & Reports**:
   - Recharts area and bar charts showing weekly fill rates and zone comparisons.
   - CSV and PDF export options for city council compliance.
   - Zone email alert dispatch system.

6. **Authentication & Role-Based Access**:
   - JWT-based login simulation with role switcher (Municipal Admin vs. Zone Viewer / Inspector).

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI components, Recharts, Lucide Icons, Sonner.
- **Backend (Phase 2 Ready)**: Python FastAPI with MongoDB/MySQL ORM hooks.
- **ML Engine**: scikit-learn Random Forest regressor simulation.

## Mocked in Frontend
- All bin telemetry and ML prediction models currently run on structured mock data contract in `/app/frontend/src/App.js` designed for mechanical replacement by FastAPI endpoints in Phase 2.

## Next Action Items (Phase 2)
1. Wire FastAPI backend endpoints (`/api/bins`, `/api/ml/predict`, `/api/routes`).
2. Integrate MySQL / MongoDB persistence layer using SQLAlchemy.
3. Configure real Leaflet.js map tiles with Mapbox API key.
