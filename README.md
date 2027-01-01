# IT Studio Breakpoint Inspector

Offline static HTML responsive inspector with three live adjustable viewport widths and overflow warnings.

[![More free tools](https://img.shields.io/badge/More%20free%20tools-itstudiosoft.com-2678dd?style=for-the-badge)](https://itstudiosoft.com)

Made by **IT Studio Soft**. Want ready-to-use apps for your business? See our programs at [itstudiosoft.com](https://itstudiosoft.com).

![Screenshot](docs/screenshot.png)

## Features
- Paste HTML with embedded CSS or load a local HTML file.
- Three independent viewport widths, draggable edges and numerical controls.
- Sandboxed previews with JavaScript disabled.
- Horizontal overflow indicator for each frame.

## Run
Open index.html in a modern browser. No backend or dependencies.

Static HTML/CSS only; scripts and ordinary external assets are blocked by iframe sandbox and CSP. Frame links have pointer interaction disabled. This is not a security sandbox for hostile HTML, and it does not emulate phones or run JS-dependent sites. Use only your own trusted HTML.

## Test
With Node.js 20+, run `node --test tests/test.js`.

MIT — Copyright © 2026 IT Studio.
https://itstudiosoft.com

