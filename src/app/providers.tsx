"use client";
import { ThemeProvider } from "next-themes";
import { createContext, useContext, useEffect, useState } from "react";
import { translations, type Language } from "@/lib/i18n";

const LanguageContext = createContext<{ language: Language; setLanguage: (l: Language) => void; t: (key: keyof typeof translations.en) => string }>({ language:"en", setLanguage:()=>{}, t:(key)=>translations.en[key] });
export function LanguageProvider({ children }: { children: React.ReactNode }) { const [language,setLanguage] = useState<Language>("en"); useEffect(()=>{ const saved=localStorage.getItem("family-language"); if(saved === "en" || saved === "mm") setLanguage(saved); },[]); useEffect(()=>{ localStorage.setItem("family-language",language); document.documentElement.lang=language === "mm" ? "my" : "en"; },[language]); const t=(key:keyof typeof translations.en)=>translations[language][key] || translations.en[key]; return <LanguageContext.Provider value={{language,setLanguage,t}}>{children}</LanguageContext.Provider>; }
export const useLanguage = () => useContext(LanguageContext);
export function Providers({ children }: { children: React.ReactNode }) { return <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange><LanguageProvider>{children}</LanguageProvider></ThemeProvider>; }
