export const markCastActive = (elements: readonly HTMLElement[], index: number, previous: number): number => {
    if (index === previous) {
        return previous;
    }
    elements[previous]?.toggleAttribute('data-cast-active', false);
    elements[index]?.toggleAttribute('data-cast-active', true);

    return index;
};
