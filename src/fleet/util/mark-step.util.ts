export const markStep = ({ dataset }: HTMLElement, step: number): void => {
    if (step >= 0 && dataset.step !== String(step)) {
        dataset.step = String(step);
    }
};
