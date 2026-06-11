# De Botanas Pedidos

Aplicacion web para pedidos semanales de viandas empresariales, optimizada para celular y preparada para deploy en Vercel.

## Requisitos

- Node.js 20 o superior
- Yarn 1.x

## Comandos

```bash
yarn install
yarn dev
yarn build
yarn preview
```

## Deploy en Vercel

Configuracion recomendada:

- Framework: Vite
- Build Command: `yarn build`
- Output Directory: `dist`

El archivo `vercel.json` ya incluye el rewrite necesario para que rutas como `/admin` funcionen al abrirlas directo.

## GitHub

```bash
git add .
git commit -m "Prepare De Botanas pedidos app"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

