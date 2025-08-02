'use client'
import { useState, useEffect } from "react";

export function useTheme() {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const response = await fetch('/api/theme');
                const { theme } = await response.json();
                setTheme(theme);
                document.documentElement.setAttribute('data-theme', theme);
            } catch (error) {
                console.error('Failed to load theme:', error);
            } finally {
                setMounted(true);
            }
        };
        loadTheme();
    }, []);

    const toggleTheme = async () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);

        try {
            await fetch('/api/theme', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ theme: newTheme }),
            });
        } catch (error) {
            console.error('Failed to save theme:', error);
        }
    };

    return { theme, toggleTheme, mounted };
}