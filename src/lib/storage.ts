// Reads a JSON value from localStorage without crashing on damaged data.
// parse returns the checked value, or null when the shape is wrong.
// Damaged or wrong-shaped data is removed and the fallback is returned.
export const readStorage = <T>(key: string, fallback: T, parse: (value: unknown) => T | null): T => {
    try {
        const data = localStorage.getItem(key);
        if (data === null) return fallback;

        const value = parse(JSON.parse(data));
        if (value !== null) return value;
    } catch {
        // invalid JSON: handled below
    }

    try {
        localStorage.removeItem(key);
    } catch {
        // storage is not available
    }
    return fallback;
};

export const isObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

export const isNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
