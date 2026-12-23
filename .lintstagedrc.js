const quote = fileNames => fileNames.map(fileName => JSON.stringify(fileName)).join(' ');

export default {
    '*': allFileNames => {
        const fileNames = allFileNames.filter(fileName => !/[\\/]\.(?:agents|claude)[\\/]/u.test(fileName));
        if (fileNames.length === 0) {
            return [];
        }
        const scripts = fileNames.filter(fileName => /\.(?:[cm]?[jt]s|[jt]sx)$/u.test(fileName));
        const lint =
            scripts.length > 0
                ? [`bun lint --no-script --type-aware --fix --deny-warnings --no-error-on-unmatched-pattern ${quote(scripts)}`]
                : [];

        return [...lint, `bun fmt --no-script --no-error-on-unmatched-pattern ${quote(fileNames)}`];
    }
};
