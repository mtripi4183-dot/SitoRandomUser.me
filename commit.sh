#!/usr/bin/env bash

cd -- "$(dirname -- "$0")" || exit 1

if ! command -v git >/dev/null 2>&1; then
    echo "Errore: Git non è installato o non è disponibile nel PATH."
    exit 1
fi

printf 'Premi INVIO per usare "COMMIT" oppure scrivi il messaggio: '
IFS= read -r MESSAGGIO || exit 1

MESSAGGIO=${MESSAGGIO:-COMMIT}

git add -A || exit 1
git commit -m "$MESSAGGIO" || exit 1
git push origin main || exit 1
git log || exit 1

echo "Operazione completata!"
