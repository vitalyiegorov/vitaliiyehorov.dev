[![russia must lose. Ukraine must win. Donate.](https://vitaliiyehorov.dev/ukraine/banner.svg)](https://savelife.in.ua/en/donate-en/)

# vitaliiyehorov.dev

The personal site of Vitalii Yehorov. [vitaliiyehorov.dev](https://vitaliiyehorov.dev) opens one of six worlds at random. Every world tells the same story and also has its own address.

| World            | Live                                               | Code                                   | Drawn with    |
| ---------------- | -------------------------------------------------- | -------------------------------------- | ------------- |
| Flight over Kyiv | [/flight](https://vitaliiyehorov.dev/flight)       | [`worlds/flight`](worlds/flight)       | three.js      |
| Snow globe       | [/globe](https://vitaliiyehorov.dev/globe)         | [`worlds/globe`](worlds/globe)         | plain WebGL 2 |
| Orchestra        | [/orchestra](https://vitaliiyehorov.dev/orchestra) | [`worlds/orchestra`](worlds/orchestra) | three.js      |
| Railway          | [/railway](https://vitaliiyehorov.dev/railway)     | [`worlds/railway`](worlds/railway)     | three.js      |
| Ship             | [/ship](https://vitaliiyehorov.dev/ship)           | [`worlds/ship`](worlds/ship)           | three.js      |
| Both ship        | [/both](https://vitaliiyehorov.dev/both)           | [`public/both`](public/both)           | HTML and CSS  |

[`worlds/README.md`](worlds/README.md) explains how a world is made. The site around them is a small Next.js app in `src/`.

## Run it

You need [Bun](https://bun.sh) 1.5 and Node 24.

```bash
bun install
bun run dev
```

After a change in `worlds/`:

```bash
cd worlds && bun install && (cd globe && bun install)
bash build.sh ship   # or flight, globe, orchestra, railway; no name builds all five
```

## Licence

The code is under the [MIT License](LICENSE). The 3D models, pictures, texts, names and brands are not: see [ASSETS-LICENSE.md](ASSETS-LICENSE.md).
