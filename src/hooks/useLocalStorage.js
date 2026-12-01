import {useState, useEffect} from "react";

export function useLocalStorage(key, initialValue) {
    // İlk render'da kayıtlı veriyi oku, yoksa başlangıç değerini kullan
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initialValue;
        } catch {
            return initialValue;
        }
    });

    // Değer her değiştiğinde tarayıcıya kaydet
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}