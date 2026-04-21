"use client";
import { ThemeProvider } from "next-themes";

export default function NextTheamProvider({children}) {
    return (
        <ThemeProvider attribute="class" defaultTheme="light">
            {children}
        </ThemeProvider>
    )
}
