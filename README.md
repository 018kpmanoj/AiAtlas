# 🗺️ AiAtlas

**Complete GenAI & Agentic AI Features Catalog**

AiAtlas is a comprehensive reference guide for building AI applications using Azure OpenAI and related services. It covers everything from basic prompting to enterprise-scale multi-agent systems.

## ✨ Features

- **200+ Features** covering GenAI and Agentic AI topics
- **Card & List Views** for browsing features
- **Smart Filtering** by category, difficulty, and tags
- **Search** to quickly find what you need
- **Light/Dark Theme** based on user preference
- **Detailed Implementation Guides** with code examples
- **Azure Services Integration** guidance
- **Prerequisites & Related Features** linking

## 📚 Categories

| Category | Description | Count |
|----------|-------------|-------|
| Getting Started | Foundation concepts and setup | 15+ |
| Prompting | Prompt engineering techniques | 25+ |
| Model Selection | Choosing and evaluating models | 20+ |
| RAG | Vector databases, embeddings, retrieval | 30+ |
| Fine-tuning | Custom model training | 20+ |
| Pipelines | Building AI workflows | 18+ |
| Single Agent | Autonomous agent systems | 22+ |
| Multi-Agent | Orchestrating multiple agents | 25+ |
| Scaling | Enterprise scale architecture | 18+ |
| Azure Services | Azure-specific implementations | 22+ |
| Security | Guardrails and safety | 15+ |
| Monitoring | Observability and tracking | 12+ |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Or use the batch file (Windows)
run.bat
```

Open http://localhost:3000 in your browser.

## 📁 Project Structure

```
AiAtlas/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   ├── categories.js      # Category definitions
│   │   ├── features-part1.js  # Getting Started, Prompting, Model Selection
│   │   ├── features-part2.js  # RAG, Embeddings, Vector DBs
│   │   ├── features-part3.js  # Agents, Multi-Agent, Scaling
│   │   ├── features-part4.js  # Azure, Fine-tuning, Security
│   │   └── index.js           # Data exports and helpers
│   ├── styles/
│   │   ├── index.css          # Global styles
│   │   └── App.css            # Component styles
│   ├── App.js                 # Main application
│   └── index.js               # Entry point
├── package.json
├── run.bat
└── README.md
```

## 🎨 Themes

AiAtlas supports both light and dark themes. Toggle using the sun/moon icon in the header. Your preference is saved in localStorage.

## 📖 Feature Content

Each feature includes:
- **Title & Description**: What the feature is about
- **Problem Statement**: What problem it solves
- **Implementation Guide**: Step-by-step with code examples
- **Azure Services**: Which Azure services to use
- **Estimated Time**: How long to implement
- **Prerequisites**: Features to learn first
- **Related Features**: Connected topics

## 🔧 Adding New Features

Features are stored in JavaScript files under `src/data/`. To add a new feature:

```javascript
{
  id: "unique-id",
  title: "Feature Title",
  category: "category-id",  // from categories.js
  difficulty: "easy|medium|hard|advanced",
  tags: ["genai", "agentic", ...],
  shortDescription: "Brief description",
  problem: "What problem does this solve?",
  implementation: `## Markdown content with code examples`,
  azureServices: ["Azure OpenAI", ...],
  estimatedTime: "2 hours",
  prerequisites: ["other-feature-id"]
}
```

## 🛠️ Tech Stack

- React 18
- Lucide React Icons
- React Markdown
- CSS Variables for theming

## 📝 License

MIT License

## 👤 Author

Created by Manoj Kumar P

---

**🗺️ AiAtlas** - Your Guide to GenAI & Agentic AI

