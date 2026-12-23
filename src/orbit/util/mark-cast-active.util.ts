export const markCastActive = (elements: readonly HTMLElement[], index: number, previous: number): number => {
    if (index === previous) {
        return previous;
    }
    const left = elements[previous];
    const entered = elements[index];
    if (left) {
        delete left.dataset.castActive;
    }
    if (entered) {
        entered.dataset.castActive = '';
    }

    return index;
};
