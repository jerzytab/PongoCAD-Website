---
title: Settings and the AI chat
description: Appearance, language, shortcuts, the optional chat and what the program keeps.
---
## Settings

{OPTIONS} opens a tab with the settings. Changes work at once; the language and the theme change after the next start.

- **Appearance**: a dark or light theme, the background of the drawing, the sizes of the cursor and grips.
- **Language**: English or Polish, also the names of commands.
- **Files**: how often copies are made and the format proposed for saving.
- **Scripts**: which Python runs them.
- **Shortcuts**: choose an action and press its new keys. {SHORTCUTS} opens this page at once, and [here is the full list](doc:reference/keys).

These settings belong to you and not to a drawing. Units, scales and styles are saved in each drawing separately.

## The AI chat

The chat can answer questions about the open drawing and draw for you. It is off until you turn it on, and everything else works without it.

1. Turn it on in {OPTIONS}.
2. Choose a provider: Claude, Gemini, OpenAI or Ollama.
3. Enter your own key. With Ollama a model can work on your own computer, without a key.
4. Open the chat with {AICHAT} and write what you need, for example: "Draw a table 1200 by 800 with four chairs".

What it draws is only a proposal until you accept it. Check the dimensions: a model can be wrong.

> Questions and parts of the drawing go straight to the provider you chose. Do not send drawings with other people's data unless you are allowed to.

## Privacy

PongoCAD has no accounts, advertisements or statistics. It uses the internet only when you open the Marketplace, use the chat or click a link. Added to that is sending commits to a server, looking at [maps from the internet](doc:manual/maps#a-map-from-the-internet) and finding a plot {since:0.2}.

| What | Where on Windows |
| --- | --- |
| Settings and recent files | registry, `HKEY_CURRENT_USER\Software\PongoCAD` |
| Copies for recovery | `%LOCALAPPDATA%\PongoCAD\PongoCAD\autosave` |
| Packages, scripts and chats | the same folder: `packages`, `scripts`, `chats` |
| Downloaded maps, up to 200 MB {since:0.2} | the same folder: `cache\maps` |
| Saved versions of a drawing {since:0.2} | a `.pongohistory` file beside the drawing |
| Keys of the chat | Windows Credential Manager |

On Linux the key of the chat is not kept: you type it again after each start. The whole description is in [PRIVACY.md](repo:PRIVACY.md).
