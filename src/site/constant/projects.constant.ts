import type { Project } from '@/site/type/project.type';

export const projects: readonly Project[] = [
    {
        name: 'Budgie',
        about: 'Money app that works offline',
        links: {
            Site: 'https://www.budgie.at',
            'App Store': 'https://apps.apple.com/app/id6757147597',
            'Google Play': 'https://play.google.com/store/apps/details?id=com.vitaliiyehorov.budgie',
            Source: 'https://github.com/budgie-at/budgie'
        }
    },
    {
        name: 'Suuudokuuu',
        about: 'Free sudoku with hints that teach',
        links: {
            Site: 'https://www.suuudokuuu.com',
            'App Store': 'https://apps.apple.com/app/id6449440933',
            'Google Play': 'https://play.google.com/store/apps/details?id=com.vitaliiyehorov.suuudokuuu',
            Source: 'https://github.com/vitalyiegorov/suuudokuuu'
        }
    },
    {
        name: 'Pony Garden',
        about: 'Maze game for ages 4 to 7',
        links: { Site: 'https://ponygarden.games', 'App Store': 'https://apps.apple.com/app/id6814132709' }
    },
    { name: 'JointLens', about: 'AI second opinion on joint scans', links: { Site: 'https://jointlens.ai' } },
    { name: 'Trust Me', about: 'AI checks a claim you say aloud', links: { Site: 'https://dutrst.me' } },
    {
        name: 'Unyoke',
        about: 'GitHub Actions on your own machines',
        links: { Site: 'https://unyoke.dev', Source: 'https://github.com/vitalyiegorov/tart-runner-fleet' }
    },
    {
        name: 'rnw-community',
        about: '23 npm packages for NestJS and React Native',
        links: { Source: 'https://github.com/rnw-community/rnw-community', npm: 'https://www.npmjs.com/org/rnw-community' }
    },
    {
        name: 'react-native-linux',
        about: 'React Native for desktop Linux',
        links: { Source: 'https://github.com/react-native-linux/react-native-linux' }
    },
    {
        name: 'Agent tooling',
        about: 'Pull requests to tools I use',
        links: {
            t3code: 'https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Avitalyiegorov',
            simlock: 'https://github.com/callstackincubator/simlock',
            'agent-device': 'https://github.com/callstack/agent-device',
            simslim: 'https://github.com/MobAI-App/simslim'
        }
    }
];
