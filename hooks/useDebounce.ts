import { useEffect, useState } from "react";

export const useDebounce = <T>(value: T, delay = 300): T => {
    const [debounceValue, setDebounceValue] = useState<T>(value);

    useEffect(() => {
        const id = setTimeout(() => {
            setDebounceValue(value);
        }, delay);

        return () => clearTimeout(id)
    }, [value, delay]);

    return debounceValue;
}