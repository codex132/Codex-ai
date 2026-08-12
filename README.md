# CØDΞX AI Studio v2

Full-suite AI interface for the hcnsec API.

## Endpoints covered
| Tab | Endpoint |
|-----|----------|
| Chat | `/v1/chat/completions` |
| Models | `/v1/models` |
| Image Gen | `/v1/images/generations` |
| Text→Speech | `/v1/audio/speech` |
| Speech→Text | `/v1/audio/transcriptions` |
| Embeddings | `/v1/embeddings` |
| Rerank | `/v1/rerank` |

## Deploy to Netlify

```bash
git init && git add . && git commit -m "codex-ai-v2"
gh repo create codex-ai-v2 --public --push
```
Then: netlify.com → New site → Import from Git → pick repo → Deploy.

## Local dev
```bash
npm i -g netlify-cli
netlify dev   # http://localhost:8888
```

## Features
- CØDΞX persona baked in (editable via ⚙ API Key modal)
- Per-session API key (sessionStorage — clears on tab close)
- System prompt override per conversation
- Temperature + max tokens control
- Clear chat button
- Image download links
- Audio playback + download
- Batch embeddings (one line = one input)
- Rerank with scores
- Model list fetched live
