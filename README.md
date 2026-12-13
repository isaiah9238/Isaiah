# Isaiah

Isaiah is a small web server with a simple JSON API. It uses only Node.js built-ins.

## Run locally

```sh
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). To run without watch mode, use `npm start`.

The server listens on `127.0.0.1` by default. Set `HOST` or `PORT` environment variables to override the defaults.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api` | List available endpoints |
| `GET` | `/api/health` | Check server health |
| `GET` | `/api/greeting?name=Ada` | Return a greeting |

Unknown paths return `404`; unsupported methods return `405`.

## Tests

```sh
npm test
```
