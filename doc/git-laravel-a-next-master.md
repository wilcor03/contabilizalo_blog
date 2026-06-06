# Pasar de Laravel (v1) a Next.js (v2) en `master` — tags y push

Repo remoto: `contabilizalo_back` (rama `master`).

## Idea general

1. **Tag `v1.0.0`** en el commit actual de `master` (el último Laravel que ya está en GitHub). Así **nunca pierdes** esa base: `git checkout v1.0.0`.
2. **Un commit (o pocos) en `master`** con todo el árbol Next.js, reemplazando Laravel.
3. **Tag `v2.0.0`** en ese nuevo commit.
4. `git push origin master` y `git push origin v2.0.0`.

No hace falta rama huérfana ni force-push si el nuevo commit **sigue** la historia de `master` (un commit normal encima de `10f49d2`).

## Paso 0 — Limpieza local (opcional)

- Si aparece un archivo raro `NUL` en `git status`, no lo subas (artefacto Windows). Elimínalo o `git clean -fd` con cuidado.
- `.env.local` ya está en `.gitignore`; no lo subas.
- `public/media/` está ignorado; en prod usarás URLs reales (`NEXT_PUBLIC_MEDIA_BASE_URL`).

## Paso 1 — Etiquetar Laravel como v1.0.0

Asegúrate de estar alineado con remoto y en el commit Laravel:

```bash
git fetch origin
git checkout master
git reset --hard origin/master
```

Crea el tag **anotado** (recomendado para releases):

```bash
git tag -a v1.0.0 -m "v1.0.0 — Stack Laravel (legacy). Último estado antes de Next.js."
git push origin v1.0.0
```

### Rama de respaldo (recomendado)

Para clonar o abrir PRs contra Laravel sin depender solo del tag:

```bash
git branch legacy/laravel-v1 v1.0.0
git push -u origin legacy/laravel-v1
```

## Paso 2 — Volver a tu trabajo Next y commitear

Si tenías cambios en curso, recupera tu árbol Next (stash o copia de respaldo). Luego:

```bash
git status
git add -A
git status   # revisa que NO entre .env.local, .next, node_modules
```

Mensaje de commit sugerido (breaking change):

```bash
git commit -m "$(cat <<'EOF'
chore!: Next.js 14 + Sanity — reemplaza Laravel en master (v2)

Stack v1 etiquetada como v1.0.0 (Laravel).
EOF
)"
```

*(En PowerShell sin heredoc, usa un solo `-m` con el texto entre comillas.)*

## Paso 3 — Tag v2.0.0 y push

```bash
git tag -a v2.0.0 -m "v2.0.0 — Next.js 14, Jamstack, Sanity/Vercel."
git push origin master
git push origin v2.0.0
```

## Si el remoto rechaza el push

- Si alguien más subió commits a `master`: `git pull --rebase origin master` y resuelve conflictos antes de push.
- **No** uses `git push --force` en `master` salvo que sepas que nadie depende de la historia actual y sea un plan acordado.

## Nota sobre el nombre del repo

`contabilizalo_back` sugiere “backend”. Con el front en el mismo repo puedes **renombrar** el repo en GitHub a algo neutro (`contabilizalo`, `contabilizalo-web`) cuando te convenga; los clones deberán actualizar `origin`.
