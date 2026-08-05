# Footer Scale Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Увеличить контактный подвал Dark Territory и сделать его мелкий текст заметно читабельнее.

**Architecture:** Структура React не меняется. Изменения ограничены CSS контактной секции и тестом, фиксирующим минимальные размеры.

**Tech Stack:** React 19, Vinext, CSS, Node test runner.

## Global Constraints

- Контактная секция: `min-height: 100svh`.
- Максимальный размер заголовка: `180px`.
- Контактные ссылки: `16px` на десктопе.
- Верхние метки и нижняя строка: `12px`.

---

### Task 1: Увеличить контактный подвал

**Files:**
- Modify: `app/globals.css`
- Test: `tests/rendered-html.test.mjs`

**Interfaces:**
- Consumes: существующие классы `.contacts`, `.contacts__body`, `.display-title--contact`, `.contacts__actions a`, `.contacts__top`, `footer`.
- Produces: увеличенная адаптивная контактная секция без изменения HTML.

- [ ] **Step 1: Написать падающий тест**

Добавить проверки `min-height: 100svh`, максимума заголовка `180px`, ссылок `16px` и футера `12px`.

- [ ] **Step 2: Запустить тест и подтвердить падение**

Run: `node --test tests/rendered-html.test.mjs`
Expected: FAIL на новых CSS-проверках.

- [ ] **Step 3: Внести минимальные CSS-изменения**

Увеличить высоту секции, внутренние отступы, размеры заголовка, ссылок, верхних меток и футера; мобильные значения задать через `clamp()`.

- [ ] **Step 4: Проверить тесты и сборку**

Run: `node --test tests/rendered-html.test.mjs`
Expected: PASS.

Run: `vinext build`
Expected: Build complete.

- [ ] **Step 5: Проверить результат в браузере**

Прокрутить к `#contacts` и убедиться, что подвал занимает экран, а мелкий текст читается без увеличения масштаба.
