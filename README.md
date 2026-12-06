# Лабораторная работа №8 — Основы TypeScript. Практикум в Node.js

Консольный учебный проект на TypeScript и Node.js (ES-модули, `NodeNext`, строгий режим `strict: true` и `noEmitOnError: true`), содержащий девять задач по работе с типами, перегрузками, обобщениями, хранилищем в памяти и рекурсивной заморозкой структур данных.

## Автор

- **ФИО:** Симоненко Регина Зиядиновна
- **Группа:** ФИТ-241

## Окружение

- **Node.js:** актуальная LTS-версия (проверяется командой `node -v`)
- **Менеджер пакетов:** `npm` (установка зависимостей по `package-lock.json` через `npm ci`)

## Установка, проверка типов, сборка и запуск

```bash
npm ci
npm run check
npm run build

## Запуск каждой задачи

node dist/task1.js
node dist/task2.js
node dist/task3.js
node dist/task4.js
node dist/task5.js
node dist/task6.js
node dist/task7.js
node dist/task8.js
node dist/task9.js