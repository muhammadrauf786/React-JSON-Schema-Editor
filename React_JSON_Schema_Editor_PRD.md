# Product Requirements Document (PRD)

**Project Title:** React JSON Schema Editor
**Category:** React/Next.js - Web Applications
**Target Audience:** Backend Developers, DevOps.

## 1. Executive Summary & Objective
Writing massive JSON config files is prone to syntax errors. The "React JSON Schema Editor" is a visual node-based editor. A user pastes a messy, unstructured text description (e.g., "I need a config for a server with 4 cores, 16GB RAM, and SSH enabled on port 2222"). The AI converts this to strict JSON. The React UI allows the user to visually edit the JSON tree before exporting it.

## 2. Core Features & Capabilities
- **Text-to-JSON:** The LLM transforms natural language requirements into a deeply nested JSON object.
- **Visual JSON Tree:** Uses `react-json-view` or a custom recursive component to display the JSON as an expandable, editable tree rather than raw text.
- **Validation:** Integrates JSON Schema validation (using `ajv`) to ensure the final output is syntactically valid before export.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Developer Tooling / State Management.
- **Dependencies:** `openai`, `react-json-view`, `ajv`.

### 3.1 Required Directory Structure
```text
React_JSON_Schema_Editor/
├── React_JSON_Schema_Editor_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/parse/route.ts
├── components/
│   ├── TextInput.tsx
│   ├── JsonTreeView.tsx
│   └── ValidationBadge.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "DevOps Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init React JSON Schema Editor`.
  - **Commit 2:** Message: `Build recursive React component for visual JSON editing`.
  - **Commit 3:** Message: `Add LLM Text-to-JSON parsing and Ajv schema validation`.

## 5. Security & Edge Cases
- **Infinite Recursion:** If the AI accidentally generates a JSON object with circular references (rare, but possible in poorly parsed data), a standard recursive React component will cause a Maximum Call Stack Exceeded error, crashing the browser. The tree viewer MUST track depth and safely abort rendering if depth exceeds 50 levels.
