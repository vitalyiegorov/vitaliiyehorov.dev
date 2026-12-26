export const veilTitle = ({ style }: HTMLElement, amount: number): void => {
    const fly = Math.min(Math.max(amount, 0), 1).toFixed(2);
    if (style.getPropertyValue('--fly') !== fly) {
        style.setProperty('--fly', fly);
    }
};
