import { useEffect, useState } from "react";

export default function useDebounce({ value, delay = 500 }) {

    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const debounce_timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(debounce_timer);
        }

    }, [delay, value])

    return debouncedValue;

}
