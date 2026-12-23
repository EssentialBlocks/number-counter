const STEP_MS = 53;

const toNumber = (value) => {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
};

const countDecimals = (value) => {
    const [, decimals = ""] = String(value ?? "").match(/^-?\d*\.(\d+)$/) || [];
    return Math.min(decimals.length, 20);
};

// Value for the data attributes. Whole numbers print as before; decimals keep
// their trailing zeros, so "99.90" still counts with two decimal places.
export const cleanNumber = (value) => {
    const decimals = countDecimals(value);
    return decimals ? toNumber(value).toFixed(decimals) : toNumber(value);
};

const formatNumber = (value, decimals, isShowSeparator, separator) => {
    const [whole, fraction] = value.toFixed(decimals).split(".");
    const decimalMark = isShowSeparator && separator === "." ? "," : ".";

    return (
        (isShowSeparator
            ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
            : whole) + (fraction ? decimalMark + fraction : "")
    );
};

/**
 * Count from startValue to target, up or down, passing each text to onUpdate.
 * Shared by the editor preview and the frontend. Returns a function that stops it.
 */
export const runCounter = ({
    startValue,
    target,
    duration,
    isShowSeparator,
    separator,
    onUpdate,
}) => {
    const end = toNumber(target);
    const start = toNumber(startValue);
    const decimals = Math.max(countDecimals(startValue), countDecimals(target));
    const scale = 10 ** decimals;

    // Equal numbers count from 0, otherwise nothing would move.
    let current = start === end ? 0 : start;
    const isUp = current <= end;
    const step = ((end - current) / duration) * STEP_MS;
    let timeoutId;

    const update = () => {
        current += step;
        const isRunning = isUp ? current < end : current > end;
        // Round away from the target, so it only shows on the last step.
        const round = isUp ? Math.floor : Math.ceil;
        const value = isRunning ? round(current * scale) / scale : end;

        onUpdate(formatNumber(value, decimals, isShowSeparator, separator));

        if (isRunning) {
            timeoutId = setTimeout(update, STEP_MS);
        }
    };

    update();

    return () => clearTimeout(timeoutId);
};
