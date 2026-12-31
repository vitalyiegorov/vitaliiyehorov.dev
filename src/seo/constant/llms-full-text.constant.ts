import { site } from '@/site/constant/site.constant';

export const llmsFullText = `# ${site.name}

> ${site.jobTitle} at ${site.employer} in Vienna, Austria. 15+ years in software, ex-founder, ex-CTO, hands-on TypeScript engineer who leads a product engineering team and runs a multi-provider fleet of AI coding agents.

Source: ${site.url}. This file holds the full text of the site as Markdown. The short index is at ${site.url}/llms.txt. Last updated: ${site.updated}.

## About

I lead engineers and a fleet of AI agents. Both ship to production.

- Role: ${site.jobTitle} at ${site.employer} (${site.employerUrl}), Vienna, since 2023
- Experience: 15+ years in software, ex-founder, ex-CTO, still writes code
- Languages: English, Ukrainian
- Location: Vienna, Austria (48.2082° N, 16.3738° E)

## Numbers: one year (12 months to 26 December 2026)

- 41,327 GitHub contributions
- 2,753 pull requests
- 23 open-source npm packages

## Method: how I work with agents

1. Plan once: one session reads the code, writes the plan and splits it into narrow briefs.
2. Fan out: Claude, GPT, Gemini and DeepSeek agents build the parts in parallel.
3. Judge hard: one reviewer per model family reads the change. Nothing merges unreviewed, and I own the merge.

## Career: fifteen years of building teams that ship

### Engineering Manager, ${site.employer}, Vienna (2023 to now)

Product engineering for a B2B asset operations platform.

### CTO, OnTheWay, Nürnberg (2021 to 2023)

A logistics marketplace from MVP to production.

### VP of Engineering, Clearmove, Kyiv and London (2019 to 2021)

Built R&D from zero to 20+ engineers.

### CTO, Omnivalor, Kyiv and Stockholm (2017 to 2019)

Two teams, one e-commerce SaaS.

### Founder and CEO, SamsonOS, Kyiv (2010 to 2017)

40+ projects for startups, with 20+ engineers.

## Selected work: things I build and maintain

### Unyoke

Open source, Go. GitHub Actions on your own Macs and Linux machines. Every job gets a throwaway VM or container.

- Site: https://unyoke.dev
- Source: https://github.com/vitalyiegorov/tart-runner-fleet

### Budgie

iOS and Android app, source available. A money app that works offline and keeps your data on your phone. You can ask its AI about your own spending.

- App Store: https://apps.apple.com/app/id6757147597
- Google Play: https://play.google.com/store/apps/details?id=com.vitaliiyehorov.budgie
- Site: https://www.budgie.at
- Source: https://github.com/budgie-at/budgie

### Suuudokuuu

Web, iOS and Android game, source available. Free sudoku with no ads. Its hints explain the technique, so you learn the next move instead of copying it.

- App Store: https://apps.apple.com/app/id6449440933
- Google Play: https://play.google.com/store/apps/details?id=com.vitaliiyehorov.suuudokuuu
- Site: https://www.suuudokuuu.com
- Source: https://github.com/vitalyiegorov/suuudokuuu

### Pony Garden

iPad, Mac and web game for ages 4 to 7. Solve hedge mazes, then feed, brush and dress a pony. No ads, no accounts, nothing to buy.

- App Store: https://apps.apple.com/app/id6814132709
- Site: https://ponygarden.games

### JointLens

Web product, medical imaging and LLMs. An AI second opinion on MRI, CT and X-ray scans of eleven joints. Several models read the scan and agree on one report.

- Site: https://jointlens.ai

### Trust Me

Web app, voice and AI. Say something for up to a minute. AI models estimate whether the claim holds up, and the app measures how your voice sounds.

- Site: https://dutrst.me

### rnw-community

Open source, TypeScript. 23 npm packages for NestJS and React Native. The most used one had 580k downloads in the past month (December 2026).

- Source: https://github.com/rnw-community/rnw-community
- npm: https://www.npmjs.com/org/rnw-community

### react-native-linux

Open source, MIT. React Native for desktop Linux, with Fabric, Skia and Vulkan on Wayland.

- Source: https://github.com/react-native-linux/react-native-linux

### Agent tooling

Upstream contributions. 33 pull requests to t3code by December 2026, plus work on simlock, agent-device and simslim.

- t3code: https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Avitalyiegorov
- simlock: https://github.com/callstackincubator/simlock
- agent-device: https://github.com/callstack/agent-device
- simslim: https://github.com/MobAI-App/simslim

## Contact

Building with AI agents, or leading a team that does? Write to me.

- LinkedIn: ${site.linkedin}
- X: ${site.x}
- GitHub: ${site.github}
- Email: ${site.email}
`;
