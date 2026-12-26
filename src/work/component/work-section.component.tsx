import { AppStoreLink } from './app-store-link.component';
import { GooglePlayLink } from './google-play-link.component';
import { WorkItem } from './work-item.component';
import { WorkLink } from './work-link.component';

export function WorkSection() {
    return (
        <section id="work" aria-labelledby="work-title">
            <h2 id="work-title" className="sr-only">
                Things I build and maintain
            </h2>
            <ol>
                <WorkItem
                    scene="budgie"
                    title="Budgie"
                    kind="iOS and Android app. Source available."
                    links={
                        <>
                            <AppStoreLink id="6757147597" project="Budgie" />
                            <GooglePlayLink id="com.vitaliiyehorov.budgie" project="Budgie" />
                            <WorkLink href="https://www.budgie.at" label="budgie.at" />
                            <WorkLink href="https://github.com/budgie-at/budgie" label="GitHub" context="Budgie on" />
                        </>
                    }
                >
                    A money app that works offline and keeps your data on your phone. You can ask its AI about your own spending.
                </WorkItem>
                <WorkItem
                    scene="sudoku"
                    title="Suuudokuuu"
                    kind="Web, iOS and Android game. Source available."
                    links={
                        <>
                            <AppStoreLink id="6449440933" project="Suuudokuuu" />
                            <GooglePlayLink id="com.vitaliiyehorov.suuudokuuu" project="Suuudokuuu" />
                            <WorkLink href="https://www.suuudokuuu.com" label="suuudokuuu.com" />
                            <WorkLink href="https://github.com/vitalyiegorov/suuudokuuu" label="GitHub" context="Suuudokuuu on" />
                        </>
                    }
                >
                    Free sudoku with no ads. Its hints explain the technique, so you learn the next move instead of copying it.
                </WorkItem>
                <WorkItem
                    scene="pony"
                    title="Pony Garden"
                    kind="iPad, Mac and web game. Ages 4 to 7."
                    links={
                        <>
                            <AppStoreLink id="6814132709" project="Pony Garden" />
                            <WorkLink href="https://ponygarden.games" label="ponygarden.games" />
                        </>
                    }
                >
                    Solve hedge mazes, then feed, brush and dress a pony. No ads, no accounts, nothing to buy.
                </WorkItem>
                <WorkItem
                    scene="joint"
                    title="JointLens"
                    kind="Web product. Medical imaging and LLMs."
                    links={<WorkLink href="https://jointlens.ai" label="jointlens.ai" />}
                >
                    An AI second opinion on MRI, CT and X‑ray scans of eleven joints. Several models read the scan and agree on one report.
                </WorkItem>
                <WorkItem
                    scene="trust"
                    title="Trust Me"
                    kind="Web app. Voice and AI. New."
                    links={<WorkLink href="https://dutrst.me" label="dutrst.me" />}
                >
                    Say something for up to a minute. AI models estimate whether the claim holds up, and the app measures how your voice
                    sounds.
                </WorkItem>
                <WorkItem
                    scene="unyoke"
                    title="Unyoke"
                    kind="Developer tool in Go. Open source."
                    links={
                        <>
                            <WorkLink href="https://unyoke.dev" label="unyoke.dev" />
                            <WorkLink href="https://github.com/vitalyiegorov/tart-runner-fleet" label="GitHub" context="Unyoke on" />
                        </>
                    }
                >
                    GitHub Actions on your own Macs and Linux machines. Every job gets a throwaway VM or container.
                </WorkItem>
                <WorkItem
                    scene="packages"
                    title="rnw-community"
                    kind="TypeScript libraries. Open source."
                    links={
                        <>
                            <WorkLink href="https://github.com/rnw-community/rnw-community" label="GitHub" context="rnw-community on" />
                            <WorkLink href="https://www.npmjs.com/org/rnw-community" label="npm" context="rnw-community on" />
                        </>
                    }
                >
                    23 npm packages for NestJS and React Native. The most used one had 580k downloads in the past month (December 2026).
                </WorkItem>
                <WorkItem
                    scene="tooling"
                    title="Agent tooling"
                    kind="Upstream contributions."
                    links={
                        <>
                            <WorkLink href="https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Avitalyiegorov" label="t3code" />
                            <WorkLink href="https://github.com/callstackincubator/simlock" label="simlock" />
                            <WorkLink href="https://github.com/callstack/agent-device" label="agent-device" />
                            <WorkLink href="https://github.com/MobAI-App/simslim" label="simslim" />
                        </>
                    }
                >
                    I fix the tools my agents run on: 33 pull requests to t3code by December 2026, plus work on simlock, agent‑device and
                    simslim.
                </WorkItem>
            </ol>
        </section>
    );
}
