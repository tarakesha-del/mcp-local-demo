# MCP + Ollama Local Automation Demo

This mini project demonstrates how to connect a **local AI model (Ollama)** with a **custom MCP (Model Context Protocol) server** to perform real-world automation — without relying on cloud APIs.

## 🧠 What It Does

The project sets up a small local agent that:
- Takes a product description or PRD as input.
- Uses **Ollama (LLaMA 3)** to generate structured tasks (epics, user stories, etc.).
- Saves those results automatically to a JSON file via a local **MCP tool**.

You can think of this as a **local AI product assistant** that converts text into structured data.

## ⚙️ How It Works

- `local-task-writer.mjs` is an MCP server exposing a `save_tasks` tool.
- VS Code + Ollama Chat (with `llama3.1:8b`) act as the AI front end.
- When prompted, Ollama generates tasks and triggers the MCP tool.
- The MCP server writes the output to `tasks.json`.

## 🧩 Stack

- **Node.js** (for the MCP server)
- **@modelcontextprotocol/sdk**
- **Ollama** running locally (tested with `llama3.1:8b`)
- **VS Code** + **Ollama Chat Extension**

## 🧭 How to Run

```bash
# 1. Clone this repo
git clone https://github.com/yourusername/mcp-local-demo.git
cd mcp-local-demo

# 2. Install dependencies
npm install

# 3. Start the MCP server
node local-task-writer.mjs
