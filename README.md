# React JSON Schema Editor

A DevOps and Backend Developer utility that turns messy, unstructured natural language into strictly formatted JSON. It features a visual, interactive JSON tree viewer/editor, and runs standard schema validation (via Ajv) to ensure output correctness before export.

## Features
- **Text to JSON:** Paste plain English ("I need a server config with 4 cores, 16gb ram") and get clean JSON.
- **Interactive Tree:** Uses `react-json-view` to easily drill down, edit, add, or delete keys visually instead of counting brackets.
- **Ajv Validation:** Validates the JSON object against a strict mock schema to prevent broken config deployments.

## Setup
1. Install dependencies (requires `react-json-view` which sometimes needs `--legacy-peer-deps` in React 18):
   ```bash
   npm install --legacy-peer-deps
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
