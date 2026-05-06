# NexusFi: The Decentralized Wealth Ecosystem

**NexusFi** is a premium, professional-grade financial platform built on the **Algorand Blockchain**. It leverages state-of-the-art AI to provide behavioral wealth insights, immersive education, and high-performance trading in a unified "Midnight Black" environment.

### 🌐 Live Demo: [market-prediction-algo.vercel.app](https://market-prediction-algo.vercel.app/)

## 🌌 The Narrative Journey

NexusFi is designed as a "Storymode" financial experience. We believe that wealth management should be as engaging as it is professional.

### 1. Immersive Entry (Landing)
Your journey begins at our narrative-driven landing page. It’s a minimal, professional environment designed to focus your mind on the goal: **Sovereignty**. By connecting your Algorand wallet, you "unlock" the full potential of the platform.

### 2. Mission Control (Dashboard)
Upon entry, you are greeted by the **NexusFi Home**. Here, your on-chain assets, recent trades, and AI-driven portfolio health are visualized in real-time.

### 3. NexusFi Academy
The **NexusFi Academy** is a cinematic learning hub. Master the fundamentals of DeFi, Algorand Smart Contracts, and Strategic Wealth Management through curated, high-quality video modules.

### 4. Behavioral AI Core
Our proprietary AI engine (powered by **Google Gemini Pro**) doesn't just track your money—it tracks your behavior.
- **AI Impact Agent**: Get real-time feedback on how potential expenses affect your long-term goals.
- **Behavioral Reports**: Generate professional PDF reports analyzing your financial personality and growth trajectory.

## 🛠 Technical Architecture

```mermaid
graph TD
    User((User)) -->|Connect Wallet| Landing[Storymode Landing Page]
    Landing --> Dashboard[NexusFi Dashboard]
    Dashboard --> AI[AI Core Analyzer]
    Dashboard --> Academy[NexusFi Academy]
    Dashboard --> Terminal[Trading Terminal]
    
    AI -->|Gemini Pro| Reports[Behavioral PDF Reports]
    AI -->|DistilBERT| ExpenseAgent[Expense Impact Agent]
    
    Terminal -->|Algokit| Blockchain[Algorand Testnet]
    Terminal -->|Real-time Data| Markets[NSE/BSE & Crypto Feeds]
```

## 🚀 Stack & Technologies

### Frontend
- **Framework**: React 18 + Vite (TypeScript)
- **Styling**: Tailwind CSS + "Midnight Black" Design System
- **Web3**: @txnlab/use-wallet-react (Pera, Defly, Lute support)
- **Charts**: Lightweight Charts (TradingView)

### Backend (AI & Engine)
- **API**: FastAPI (Python)
- **LLM**: Google Gemini Pro API
- **NLP**: HuggingFace Transformers (DistilBERT for classification)
- **PDF Engine**: FPDF2 for branded financial reports

### Blockchain
- **Network**: Algorand Testnet
- **Protocol**: ARC4 Smart Contracts

## 📦 Getting Started

### Prerequisites
- Node.js v20+
- Python 3.11+
- Algorand Testnet Wallet (Pera/Defly)

### Installation

1.  **Clone & Navigate**:
    ```bash
    git clone https://github.com/AnirudhPratapSinghYadav/MarketPredictionAlgo.git
    cd MarketPredictionAlgo
    ```

2.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

3.  **Backend Setup**:
    ```bash
    cd backend
    python -m venv venv
    ./venv/Scripts/activate
    pip install -r requirements.txt
    python main.py
    ```

## 🔒 Security

NexusFi uses non-custodial wallet connections. We never store your private keys. All AI processing is done using your public transaction history and encrypted session data.

---
*Developed for the future of finance by the NexusFi Team.*
