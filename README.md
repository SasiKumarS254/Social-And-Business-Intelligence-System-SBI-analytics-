# 🌐 Social and Business Intelligence System (SBI Analytics)

> **An advanced, real-time Social & Business Intelligence platform engineered to bridge consumer digital footprints with predictive enterprise decision-making.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Recharts](https://img.shields.io/badge/Recharts-2.x-22C55E)](https://recharts.org/)

---

## 📌 Executive Summary

Modern enterprises operate in hyper-competitive markets where digital consumer interactions happen at unprecedented velocity. The **Social and Business Intelligence System (SBI Analytics)** solves data fragmentation by unifying multi-channel consumer interactions into a unified analytics powerhouse.

SBI Analytics integrates multi-source streaming and batch ingestion, natural language sentiment mining, clickstream web usage telemetry, and time-series demand forecasting into an intuitive executive dashboard.

---

## 🚀 Key Modules & Capabilities

### 1. 🔄 Multi-Source Data Ingestion & Preprocessing
- **Live E-Commerce Web Mining**: Direct link ingestion from platforms like Amazon, Flipkart, Myntra, Croma, and Nykaa to extract real-time customer reviews, ratings, and sentiment signals.
- **Enterprise CSV Ingestion**: High-throughput parsing supporting large customer intelligence corpora with schema auto-detection.
- **Data Preprocessing Engine**: Automated deduplication, missing value imputation, noise stripping, text tokenization, and normalization.

### 2. 🧠 NLP & Sentiment Mining Studio
- **Multi-Class Sentiment Classification**: Real-time polarity scoring (Positive, Neutral, Negative) with aspect-level categorization.
- **Keyword & Topic Extraction**: Identifies trending phrases, product pain points, and feature compliments.
- **Customer Feedback Aggregator**: Deep dive into customer satisfaction across multiple product categories.

### 3. 🔍 Web Usage Mining & Behavioral Clustering
- **Clickstream Telemetry**: Traverses user navigation pathways, bounce rates, and session durations.
- **Association Rule Mining**: Discovers cross-sell patterns and user purchase pathways (Support, Confidence, Lift metrics).
- **Behavioral Customer Segmentation**: K-Means clustering isolating High-Value Champions, Bargain Hunters, At-Risk Churners, and Casual Browsers.

### 4. 📈 Trend Intelligence & Executive Reporting
- **Predictive Time-Series Forecasting**: Demand trajectory forecasting with Holt-Winters exponential smoothing and 95% confidence intervals.
- **Velocity & Momentum Scoring**: Identifies rapidly emerging consumer interest spikes.
- **Executive Dossier Generator**: One-click generation of comprehensive C-level business intelligence reports with printable PDF exports.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19 (TypeScript), React Hooks, Context API |
| **Build Tool & Bundler** | Vite 6.x with Fast Refresh (HMR) |
| **Styling & Design** | Tailwind CSS v4, Lucide React Icons |
| **Data Visualizations** | Recharts (Area, Bar, Line, Pie, Radar, Scatter Charts) |
| **Web Mining Engine** | Custom heuristic e-commerce tokenization and real-time attribute extractor |
| **Data Formats** | CSV, JSON, REST API Streams |

---

## 📂 Project Structure

```bash
sbi-analytics/
├── public/                 # Static assets & icons
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── common/         # Buttons, Modals, Cards, Metric tiles
│   │   ├── layout/         # Sidebar, Header, Navigation
│   │   └── pages/          # Core Module Views
│   │       ├── Dashboard.tsx            # Executive Overview
│   │       ├── DataSources.tsx          # Ingestion & Live Web Mining
│   │       ├── DataPreprocessing.tsx    # Cleaning & Tokenization
│   │       ├── SentimentAnalysis.tsx    # NLP & Sentiment Studio
│   │       ├── BehaviourExplorer.tsx    # Web Usage & Association Rules
│   │       ├── TrendForecasting.tsx     # Demand Forecasting
│   │       ├── CustomerSegments.tsx     # K-Means Segmentation
│   │       ├── ReportsCentre.tsx        # Business Intelligence Dossiers
│   │       └── Settings.tsx             # System Preferences & Languages
│   ├── context/            # Global Data & State Management
│   ├── i18n/               # Multi-language localization
│   ├── types/              # Comprehensive TypeScript interfaces
│   ├── utils/              # Data parsing, mining & forecasting math
│   │   ├── ecommerceMiningEngine.ts     # Live Amazon/Flipkart mining
│   │   └── mockData.ts                  # Seed intelligence records
│   ├── App.tsx             # Root Application Router
│   ├── index.css           # Global Tailwind CSS Styles
│   └── main.tsx            # Application Entry Point
├── package.json            # Dependencies & Scripts
├── tsconfig.json           # TypeScript Configurations
└── vite.config.ts          # Vite Configuration
```

---

## ⚡ Quickstart Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ or 20+ recommended)
- `npm` or `yarn`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SasiKumarS254/Social-And-Business-Intelligence-System-SBI-analytics-.git
   cd Social-And-Business-Intelligence-System-SBI-analytics-
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```
   The compiled production build will be generated in `dist/`.

---

## 📊 Sample Datasets Included

The repository includes pre-curated industry datasets ready for upload into the **Data Sources** page:
- `sbi_analytics_customer_intelligence_corpus.csv` — Comprehensive multi-domain enterprise corpus
- `sbi_dataset_1_electronics_wearables.csv` — Smart gadgets and wearable tech consumer records
- `sbi_dataset_2_cloud_saas_software.csv` — B2B SaaS adoption and churn indicators
- `sbi_dataset_3_smarthome_appliances.csv` — Home automation and IoT appliance feedback

---

## 📜 License

This project is developed for academic capstone research and enterprise business analytics benchmarking.
Licensed under the [MIT License](LICENSE).
