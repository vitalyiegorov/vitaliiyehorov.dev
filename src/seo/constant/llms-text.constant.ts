import { site } from '@/site/constant/site.constant';

export const llmsText = `# ${site.name}

> ${site.jobTitle} at ${site.employer} in Vienna, Austria. 15+ years in software, ex-founder, ex-CTO, hands-on TypeScript engineer who leads a product engineering team and runs a multi-provider fleet of AI coding agents.

Personal site: ${site.url}. Last updated: ${site.updated}.

## Profile

- Role: ${site.jobTitle}, ${site.employer} (${site.employerUrl}), B2B SaaS asset operations platform, since 2023
- Previously: CTO at OnTheWay (2021-2023), VP of Engineering at Clearmove (2019-2021), CTO at Omnivalor (2017-2019), Founder and CEO of SamsonOS (2010-2017)
- Stack: TypeScript, Node.js, NestJS, React, React Native, Next.js, Go, CI/CD, monorepos, microservices
- Languages: English, Ukrainian
- Location: Vienna, Austria

## How he works with AI agents

One session plans the work, agents from different model families build it in parallel, and a council of one reviewer per family reads every diff before merge.

## Numbers (12 months to 26 December 2026)

- GitHub: 41,327 contributions, 2,753 pull requests
- 23 open-source npm packages (rnw-community)

## Selected work

- [Unyoke](https://unyoke.dev): GitHub Actions on your own Macs and Linux machines, every job in a throwaway VM or container ([source](https://github.com/vitalyiegorov/tart-runner-fleet))
- [Budgie](https://www.budgie.at): a money app that works offline and keeps your data on your phone, with an AI you can ask about your own spending ([App Store](https://apps.apple.com/app/id6757147597), [Google Play](https://play.google.com/store/apps/details?id=com.vitaliiyehorov.budgie), [source](https://github.com/budgie-at/budgie))
- [Suuudokuuu](https://www.suuudokuuu.com): free sudoku for web, iOS and Android with no ads and hints that explain the technique ([App Store](https://apps.apple.com/app/id6449440933), [Google Play](https://play.google.com/store/apps/details?id=com.vitaliiyehorov.suuudokuuu), [source](https://github.com/vitalyiegorov/suuudokuuu))
- [Pony Garden](https://ponygarden.games): solve hedge mazes and care for a pony on iPad, Mac and the web. Ages 4 to 7, no ads, no accounts, nothing to buy ([App Store](https://apps.apple.com/app/id6814132709))
- [JointLens](https://jointlens.ai): an AI second opinion on MRI, CT and X-ray scans of eleven joints
- [Trust Me](https://dutrst.me): say something for up to a minute, and AI models estimate whether the claim holds up
- [rnw-community](https://github.com/rnw-community/rnw-community): 23 npm packages for NestJS and React Native. The most used one had 580k downloads in the past month (December 2026)
- [react-native-linux](https://github.com/react-native-linux/react-native-linux): React Native for desktop Linux, with Fabric, Skia and Vulkan on Wayland. Open source, MIT
- [Agent tooling](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Avitalyiegorov): 33 pull requests to t3code by December 2026, plus work on simlock, agent-device and simslim

## Contact

- LinkedIn: ${site.linkedin}
- X: ${site.x}
- GitHub: ${site.github}
- Email: ${site.email}

## Optional

- [Full text](${site.url}/llms-full.txt): every section of the site as one Markdown file
`;
