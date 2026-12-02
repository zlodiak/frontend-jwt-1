---
description: Пройтись по страницам приложения, протестировать адаптивность при разных ширинах
---

## Правило сохранения скриншотов

ВСЕГДА сохраняй скриншоты в `.playwright-mcp/` — никогда не сохраняй рядом с исходниками проекта.

## Порядок действий

1. Определи список страниц по `src/app/**/*.routes.ts` или `app.routes.ts`
2. Открой каждую страницу через `playwright_browser_navigate`
3. Для каждой страницы сделай скриншоты при ширинах:
   - `1920x1080` — десктоп
   - `768x1024` — планшет
   - `375x812` — мобильный
4. Сохраняй скриншоты в `.playwright-mcp/` с понятными именами:
   ```
   playwright_browser_take_screenshot(filename=".playwright-mcp/{page-name}-{width}.png", ...)
   ```
5. После завершения тестирования ВСЕГДА удаляй все скриншоты из `.playwright-mcp/`:
   ```
   rm -rf .playwright-mcp/*.png
   ```

## Пример

```
playwright_browser_take_screenshot(type="png", filename=".playwright-mcp/auth-1920.png", fullPage=true, scale="device")
```

## Важно

- Никогда не используй `filename="page-auth.png"` — это создаст файл в корне проекта
- Всегда используй префикс `.playwright-mcp/`
- После завершения — удаляй скриншоты, чтобы не засорять репозиторий
