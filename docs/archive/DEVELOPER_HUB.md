# Developer Hub

The Developer Hub is a curated directory of open-source AI tools, plus RayneOps Weekly, the newsletter for builders.

## What is live

- **Tools directory** at `/developer-hub`, with category filters that work without JavaScript (`?category=…`).
- Each entry shows a summary, category, license, a last-verified date, and a link to the source repository.
- **Editorial attribution**: entries are curated by the RayneOps editorial team. The page says so, and says nothing is sponsored.
- **RayneOps Weekly** signup, using a separate consent checkbox from any other form. Double opt-in is on by default.

## How entries are added

1. Find the repository and read its license file yourself.
2. Confirm the link returns HTTP 200 and that the GitHub licence field matches your reading.
3. Add the entry to `src/lib/data/developer-hub.ts` with `lastVerified` set to the date you checked.
4. Run `npm test`. The catalog test rejects non-GitHub links, malformed verification dates, and any licence recorded as `NOASSERTION`. It cannot check the licence itself, so the step-2 check is manual.

The current directory has seven entries, each verified on 2026-11-03 against GitHub: Ollama, llama.cpp, Hugging Face Transformers, LangChain, Gradio, Whisper, and Supabase. Open WebUI was excluded because its licence is not machine-readable.

"Publication date" on the site means the date we last verified an entry. We do not have repository creation dates for every tool and do not display them.

## Not live yet (planned)

- Developer accounts and profiles
- Community submissions
- Messaging and collaboration spaces
- Developer project showcases
- Community discussions
- User-generated resources
- AI-assisted content intelligence (any suggestion would be reviewed by an editor)

These appear on the page under "Roadmap" and are labelled as not available.

## Constraints

- No autonomous scraping or publishing. Every entry is added by a person.
- No fabricated weekly issues. The newsletter says it sends only when there is something worth reading.
- Future management of the directory moves to RayneOps Command (see `COMMAND_INTEGRATION.md`).
