# MCP Search Project

A prototype project for building a Solr-backed search assistant using MCP tool integration and OpenAI chat models.

This repository includes multiple Python entrypoints for:
- a FastAPI web UI (`app.py`)
- command-line chatbot clients (`simple_chatbot.py`, `mcp_chatbot.py`)
- MCP tool servers that query Solr (`new_mcp_server.py`, `solr_search_server.py`, `solr_client.py`, `search_server.py`, `simple_solr_mcp.py`)
- a sample Streamlit demo UI (`demo_ui.py`)

## Features

- Solr document search via MCP tool calls
- OpenAI chat assistant integration
- Multiple Solr core/server examples:
  - `doc_demo`
  - `MCP_ALL_CORE`
  - `AGILE_DOC_CORE`
- Experimentation with FastAPI, Streamlit, and MCP-based chat flows

## What this project demonstrates

- Full-stack architecture: React frontend + FastAPI backend + Solr search
- API design and asynchronous request handling
- Search system integration with Solr and MCP tooling
- Chatbot-style UX and natural language query handling
- Project cleanup and documentation for portfolio presentation

## Requirements

- Python 3.10+ (recommended)
- `requirements.txt`

Install dependencies:

```bash
pip install -r requirements.txt
```

## Environment

Create a `.env` file in the project root with the following values:

```env
OPENAI_API_KEY=your_openai_api_key
GROQ_API_KEY=your_groq_api_key   # optional, only if using groq-based code paths
```

## Portfolio-ready version

This project can be presented as a full-stack search assistant that combines:
- React frontend in `frontend/` for a modern UI
- FastAPI backend in `app.py` for API and chatbot routing
- Solr search integration via `solr_client.py` and MCP tooling
- Optional OpenAI/MCP assistant support through `simple_chatbot.py`

The clean, interview-ready version should focus on:
- a single stable UI flow (`frontend/`)
- a clear backend API contract (`/search`)
- Solr document search and result rendering
- architecture and data flow explanation

## Solr Setup

Ensure Apache Solr is running locally on `http://localhost:8983` and the expected cores exist.

Common cores referenced in this project:
- `doc_demo`
- `MCP_ALL_CORE`
- `AGILE_DOC_CORE`

If your core names differ, update the connection URLs in the relevant Python files.

## Usage

### 0. React frontend

A React frontend is available in the `frontend/` folder.

The React app sends requests to the backend `/api/search` route and renders structured Solr results.

Run the backend and frontend separately during development:

```bash
# Start backend
cd /home/pranali_s/pranali_S_backup_sept_2025/WSS/WSS/mcp_learning/mcp_search_project
source .venv/bin/activate
uvicorn app:app --host 127.0.0.1 --port 8000

# Start React UI
cd frontend
npm install
npm run dev
```

Then open the Vite URL shown in the terminal, usually `http://localhost:5173`.

### 1. FastAPI web UI

Start the MCP tool server and the FastAPI app:

```bash
python new_mcp_server.py
python app.py
```

Then open `http://localhost:8000`.

> Note: `app.py` is configured to use the existing `template/` directory and `template/index.html` in this repository.

### 2. Simple MCP Chatbot

Start the MCP server and run the chatbot client:

```bash
python new_mcp_server.py
python simple_chatbot.py
```

This client launches a console-based chat loop and uses `new_mcp_server.py` as the tool provider.

### 3. Alternative MCP Agent

Use `solr_search_server.py` with `mcp_chatbot.py`:

```bash
python solr_search_server.py
python mcp_chatbot.py
```

This flow demonstrates an alternate MCP server and tool registration style.

### 4. Direct Solr MCP Server

Start the direct Solr MCP server and then use a client that connects to it:

```bash
python simple_solr_mcp.py
python simple_chatbot.py
```

This path targets `AGILE_DOC_CORE` directly and serves a `search_solr` tool.

### 5. Streamlit Demo UI

Run the demo UI with Streamlit:

```bash
streamlit run demo_ui.py
```

This file is a sample frontend that uses a chatbot class with a Streamlit interface.

## File Overview

- `app.py` - FastAPI web app exposing `/` and `/search`
- `simple_chatbot.py` - OpenAI + MCP console chatbot using `new_mcp_server.py`
- `mcp_chatbot.py` - Alternate OpenAI/MCP client using `solr_search_server.py`
- `new_mcp_server.py` - MCP server exposing Solr search tools via FastMCP
- `solr_search_server.py` - MCP server that provides `search_documents` for a Solr core
- `solr_client.py` - MCP tool server implementing `search_solr`
- `search_server.py` - example server with manually registered Solr search tools
- `simple_solr_mcp.py` - direct Solr MCP server targeting `AGILE_DOC_CORE`
- `demo_ui.py` - Streamlit-based demo UI (experimental and may require cleanup)
- `requirements.txt` - Python dependencies
- `template/index.html` - web UI template file

> Experimental files: `demo_ui.py` and `search_server.py` are not part of the polished portfolio flow. The cleaner production-ready UI flow is `frontend/` + `app.py`.

## Notes

- Update Solr URLs and core names to match your deployment.
- `simple_chatbot.py` and `mcp_chatbot.py` rely on OpenAI API access.
- If you see template lookup issues, rename `template/` to `templates/` or update `app.py`.

## Troubleshooting

- Make sure Solr is reachable at `http://localhost:8983`
- Verify the expected core exists and is populated with documents
- Check that `OPENAI_API_KEY` is loaded from `.env`
- If `new_mcp_server.py` fails, confirm the MCP package is installed and the server transport is supported

---

Enjoy experimenting with Solr search + MCP chat integration!