"use client";

import { createContext, useContext, useState } from "react";

const WidgetsContext = createContext();

export function WidgetsProvider({ children }) {

    const [widgets, setWidgets] = useState([]);
    const value = {widgets, setWidgets};

    return(
        <WidgetsContext.Provider value={value}>
            {children}
        </WidgetsContext.Provider>
    );
}

export function useWidgets() {
    const context = useContext(WidgetsContext);
    if (!context) {
        throw new Error("useWidgets must be used inside a WidgetsProvider");
    }
    return context;
}