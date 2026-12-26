# Правила для агентов

Ветка main это живой сайт: каждый push сразу публикуется.

- Работать только от свежей main: `git fetch origin && git switch main && git pull --ff-only`. Ветки `dl-*` и `tmp-*` служебные, в main их не переносить (ни merge, ни rebase, ни cherry-pick).
- Перед push посмотреть `git log --oneline origin/main..HEAD` и `git diff --stat origin/main HEAD`. Там должны быть только свои правки; если есть чужие коммиты или файлы, push не делать.
- Временные файлы и архивы в main не класть. Весь сайт должен быть меньше 1 ГБ, это лимит GitHub Pages.
