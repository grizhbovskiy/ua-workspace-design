# rbua-design-team

## Налаштування середовища

1. Встанови Homebrew:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. Встанови залежності та налаштуй інструменти:
   ```bash
   make all
   ```
   > Потрібен API ключ Lokalise: https://app.lokalise.com/profile#apitokens
   >
   > Для Mobbin MCP потрібен платний план Mobbin (Pro). Після `make all` виконай `opencode mcp auth mobbin`, щоб авторизуватись.

3. Налаштуй OpenCode:
   > Гайд: https://wiki.rbinternational.com/confluence/pages/viewpage.action?pageId=5334903423

4. Встанови superpowers для OpenCode:
   ```bash
   make superpowers
   ```

5. Встанови Skill Creator Code

6. Встанови Claude Code:
   ```bash
   npm install -g @anthropic-ai/claude-code
   ```

7. Ініціалізуй конфігурацію Claude Code для проєкту:
   ```bash
   make claude
   ```
   > Після цього відредагуй `CLAUDE.md` — додай контекст свого проєкту.
   >
   > Mobbin MCP для Claude Code підключено через `.mcp.json`. При першому запуску підтверди сервер, потім виконай `/mcp` (без аргументів), обери `mobbin` у списку → Authenticate. Або глобально для всіх проєктів: `claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp`.
   >
   > scrn.gallery MCP (`https://scrn.gallery/mcp`) також підключено через `.mcp.json` під назвою `scrn`. Якщо сервер вимагає авторизацію — `/mcp` → `scrn` → Authenticate. Глобально: `claude mcp add scrn --scope user --transport http https://scrn.gallery/mcp`.

## Доступні команди

```bash
make help       # показати всі команди
make all        # повне налаштування (brew + superpowers + lokalise + mobbin + scrn)
make brew       # встановити Homebrew залежності
make superpowers # встановити superpowers для OpenCode
make lokalise   # підключити Lokalise MCP до OpenCode
make mobbin     # підключити Mobbin MCP до OpenCode
make scrn       # підключити scrn.gallery MCP до OpenCode
make claude     # ініціалізувати конфіг Claude Code
```
