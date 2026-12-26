import { MethodStep } from './method-step.component';

export function MethodSection() {
    return (
        <section id="method" aria-labelledby="method-title">
            <h2 id="method-title" className="sr-only">
                How I work with agents
            </h2>
            <ol>
                <MethodStep scene="plan" title="Plan once." label="How I work with agents: 1 of 3">
                    One session reads the code, writes the plan and splits it into narrow briefs.
                </MethodStep>
                <MethodStep scene="fan" title="Fan out." label="How I work with agents: 2 of 3">
                    Claude, GPT, Gemini and DeepSeek agents build the parts in parallel.
                </MethodStep>
                <MethodStep scene="council" title="Judge hard." label="How I work with agents: 3 of 3">
                    One reviewer per model family reads the change. Nothing merges unreviewed, and I own the merge.
                </MethodStep>
            </ol>
        </section>
    );
}
