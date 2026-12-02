---
name: create-component-with-time-button
description: Создаёт Angular-компонент с кнопкой в шаблоне, по клику на которую открывается alert с текущим временем в человеческом формате
---

## Описание навыка

При создании нового Angular-компонента автоматически генерируй компонент со встроенной кнопкой.
По клику на кнопку должен открываться `alert` с текущим временем, отформатированным в человекочитаемом виде (например: "Сегодня 29 ноября 2026 г., 19:08").

## Правила

1. Создай Angular standalone-компонент в папке `src/app/components/<component-name>/` с файлами:
   - `<component-name>.component.ts`
   - `<component-name>.html`
   - `<component-name>.scss`

2. В шаблоне (`*.html`) добавь кнопку:
   ```html
   <button class="time-button" (click)="showCurrentTime()">Показать текущее время</button>
   ```

3. В компоненте (`*.component.ts`) реализуй метод `showCurrentTime()`:
   ```typescript
   showCurrentTime(): void {
     const now = new Date();
     const formatted = now.toLocaleString('ru-RU', {
       weekday: 'long',
       year: 'numeric',
       month: 'long',
       day: 'numeric',
       hour: '2-digit',
       minute: '2-digit'
     });
     alert(formatted);
   }
   ```

4. Имя компонента — `PascalCase` с префиксом `app-` (например, `app-time-button`).
5. Стилизуй кнопку через `*.scss` — минимальная стилизация, центрированная кнопка.
6. Не добавляй лишние зависимости, только `Component` из `@angular/core`.

## Пример

Для имени `time-button` создай:

- `src/app/components/time-button/time-button.component.ts`
- `src/app/components/time-button/time-button.html`
- `src/app/components/time-button/time-button.scss`
