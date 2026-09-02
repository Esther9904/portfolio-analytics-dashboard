"use client";

import { createContext, useContext, useState} from "react";

const themes = {
    blue: {
        primaryButton: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700",
        cardAccent: "border-l-4 border-blue-600",
        heading: "text-xl font-semibold text-blue-600 mb-4"
    },

    green: {
        primaryButton: "bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700",
        cardAccent: "border-l-4 border-green-600",
        heading: "text-xl font-semibold text-green-600 mb-4"
    }
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(themes["blue"])
    const value = {theme, setTheme}

    return(
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider")
    }
    return context;
}