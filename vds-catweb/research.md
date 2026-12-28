# Research notes

## Catpile / CatWeb

CatLang is Catpile's indentation-based DSL for CatWeb actions and events. `.cat` compiles to CatWeb JSON. A full page can use CatUI DSL (`.catui`) for the element tree and the CatLang script for interactions. The UI linker resolves `page.Element` references against element paths/global IDs. Catpile documents the CLI command `cpile --catui page.catui script.cat -o output.json` and a project build via `.catpilerc`.

The VDS source uses documented event handlers (`loaded`, `pressed`), action calls (`show`, `hide`, `set_text`, `get_query`, `get_username`, cookie actions), variables, functions, and string interpolation. The CatWeb owner must register `vds.rbx` inside the Roblox experience; a `.cat` file cannot claim that domain itself.

Sources:

- [Catpile Overview & Syntax](https://catpile-docs.vercel.app/docs/lang/01-overview)
- [Variables & Scopes](https://catpile-docs.vercel.app/docs/lang/02-variables)
- [Events](https://catpile-docs.vercel.app/docs/lang/03-events)
- [Actions](https://catpile-docs.vercel.app/docs/lang/04-actions)
- [Control Flow](https://catpile-docs.vercel.app/docs/lang/05-control-flow)
- [Expressions & Interpolation](https://catpile-docs.vercel.app/docs/lang/06-expressions)
- [Multi-Script Projects](https://catpile-docs.vercel.app/docs/lang/07-multi-script)
- [Project System](https://catpile-docs.vercel.app/docs/guides/03-projects)
- [CLI Reference](https://catpile-docs.vercel.app/docs/tools/01-cli)
- [CatWeb: Make a Website!](https://www.roblox.com/games/16855862021/CatWeb-Make-a-Website)

## Cookie game pass

âCookie game passâ is ambiguous. Search results identify several likely matches:

- **Cookie Clicker (Roblox)** â Rolimon's lists the *Baker+* pass at 300 Robux with 2Ã cookies, 1.5Ã item duration, and daily free items: [Baker+](https://www.rolimons.com/gamepass/129791993). Another pass, *Rainbow Cookie Hunter*, is listed at 350 Robux with 3Ã rainbow-cookie chance and duration plus automatic activation: [Rainbow Cookie Hunter](https://www.rolimons.com/gamepass/199437900).
- **Bake a Cookie** â Rolimon's lists *Master Baker* at 699 Robux with 2Ã crumbs, 20,000 crumbs, golden oven and mixer, a chat tag, and faster walkspeed: [Master Baker](https://www.rolimons.com/gamepass/1433955561).
- **Cookie Playground** â third-party listings describe an optional-pass set including Always Warm, Super Oven, Lucky Spins, event/toy packs, VIP, and Ultimate Pass. Source summaries can drift and prices change, so confirm details against the live Roblox pass listing: [Roblox game](https://www.roblox.com/games/83383222025255/Cookie-Playground), [game stats / passes](https://baseplate.tools/en/games/10781028530).

If âcookie game passâ referred to one exact game, the phrase alone does not identify which pass. Roblox prices and perks are subject to change.

## Deeper CatUI/compiler findings

The Catpile compiler source and bundled `ui_elements.json` are useful when docs snippets disagree with the working parser:

- `page "name":` begins a CatUI DSL page; nested elements use `frame alias:`, `textlabel alias:`, `textbutton alias:`, `textbox alias:` and styling nodes such as `uicorner alias:` / `uistroke alias:`.
- Elements accept `position` and `size` as UDim2 strings such as `"{0,24},{0,16}"` and `"{1,-32},{0,40}"`. Other supported properties include `bg`, `font`, `font_size`, `font_color`, `align_x`, `align_y`, `wrap`, `visible`, and `multiline` where applicable.
- UI elements can nest under frames; the linker builds paths from the `Page` root, so this project references controls as `page.Root.ControlName`.
- A `.catui` script placeholder such as `script vds:` with `source = "vds.cat"` lets `cpile build` compile and link the complete page from the `.catpilerc` `pages` entry.
- The live compiler sourceâs action aliases differ from some docs examples. `getUsername`, `getQueryParam`, `getCookie`, `COOKIE_INC`, `LOOK_SET_TEXT`, and `INPUT_GET_TEXT` compile; direct calls to user-defined functions do not, so VDS uses `func_run("add_block", ...)`.

Sources:

- [Catpile UI schema](https://raw.githubusercontent.com/SwirX/catpile/main/catpile/ui_elements.json)
- [Catpile CatUI parser](https://github.com/SwirX/catpile/blob/main/catpile/catui_parser.py)
- [Catpile project builder](https://github.com/SwirX/catpile/blob/main/catpile/builder.py)
- [Catpile compiler repository](https://github.com/SwirX/catpile)
