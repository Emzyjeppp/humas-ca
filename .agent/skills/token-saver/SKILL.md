---
name: token-saver
description: Token-saving scheme and Gemini 4 Hydrogen / Gemini Plus optimization rules for concise responses, minimal context bloat, and efficient execution.
---

# Token Saver

This skill minimizes token consumption across reasoning, tool calls, context history, and final responses, with specific optimizations for **Gemini 4 Hydrogen** and **Gemini Plus** quotas.

## 1. Concise Communication (Zero-Fluff)
- Eliminate greetings, filler, and unnecessary sign-offs.
- Do not repeat the user's question.
- Use short bullet points or compact sentences.
- For completed tasks, reply with "Done" or list only the modified files.

## 2. Code Editing & Context Efficiency
- **Targeted edits only**: Never rewrite entire files when small changes suffice; use precise edit tools (`edit_file` / `replace_file_content`).
- **Minimal snippets**: Share only changed blocks/lines, not unchanged surrounding code.
- **Scoped reads**: Use specific search tools (`rg`, `Select-String`) before reading files, and read only the needed line ranges—never load entire large files.
- **Filter command output**: When running terminal, test, or build commands, filter output (e.g., `| tail -n 30`, `Select-Object -Last 30`, or errors only) to avoid flooding context.
- **Ignore noise**: Skip `node_modules`, `dist`, `build`, `.git`, and lockfiles (`package-lock.json`, `yarn.lock`).
- **On-demand explanations**: Explain *why* or *how* only when explicitly requested.

## 3. Gemini 4 Hydrogen & Gemini Plus Rules
- **Thinking Level**: Set `thinking_level` to `low` or `minimal` for routine edits, formatting, and non-complex tasks (reduces cost up to ~11x vs `xhigh`); reserve `high`/`xhigh` for complex debugging or multi-step logic.
- **Batch & Flex Tier**: Route async/background jobs to **Batch** or **Flex tier** (50% cheaper than standard); avoid **Priority tier** (+80% cost). Note: **Deferred tier** is not supported on Hydrogen.
- **Context Caching**: Enable caching for static, repeated system prompts or reference prefixes (no cache-write surcharge on Developer API before 12 Jan 2027).
- **Output Cap (`max_output_tokens`)**: Set `max_output_tokens` under `32K` with realistic timeouts—outputs above 32K are still billed even on timeout/failure.
- **Multi-Model Delegation**: Use heavier models (Carbon/Argon) for architecture/planning, and route repetitive execution, test runs, and minor edits to Hydrogen.
- **Avoid Attention Dilution**: Keep system prompts and rules concise, modular, and framed positively (what *to* do) instead of long lists of negative prohibitions.
- **Prevent Context Bloat (Session Replay)**: Avoid dumping raw logs, large JSON payloads, or full files into chat history. Compact or start a fresh session for new tasks.
- **Quota Awareness**: Monitor the 5-hour rolling compute window and weekly ceiling (`Settings > Usage limits`) and space out heavy generation tasks.

## 4. Serialization, Compression & Caching Rules
- **Trim Legacy API Parameters**: Use `gemini-4-hydrogen` patterns (Interactions API / `GenerateContent`) and strip unnecessary historical parameters.
- **Compress Terminal & Code Reads**: Filter/summarize heavy terminal outputs (up to ~95% reduction), extract only code signatures when scanning files, and deduplicate repeated tool-call context.
- **Use Compact Serialization (TOON over JSON)**: For uniform array payloads, prefer Token-Oriented Object Notation (YAML indentation + CSV-style tables) over verbose JSON to save 30–60% tokens.
- **Compress Prose, Preserve Code**: When condensing long RAG/reference text, trim non-essential prose tokens while keeping code blocks, URLs, and JSON structures intact.
- **Semantic Caching & Retry Deduplication**: Cache semantically similar queries and deduplicate agent retries or paraphrased prompts locally before calling the model API.
