#!/bin/sh
# Запускается перед каждым git commit (через simple-git-hooks).

if [ "$(git branch --show-current)" = "main" ]; then
  echo "✖ Коммит в main запрещён. Открой ветку ДЗ или задачи через /start-task."
  exit 1
fi

# Проверяем только файлы, которые попадают в коммит.
npx biome check --staged --no-errors-on-unmatched
