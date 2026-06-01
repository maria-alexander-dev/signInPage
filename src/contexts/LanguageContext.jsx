import { useState } from "react";
import { LanguageContext } from "../utils/contextUtils";

export function LanguageProvider(props) {
    const [language, setLanguage] = useState('english');

    const updateLanguage = (e) => {
        setLanguage(e.target.value.toLowerCase())
    }
    
    return (
        <LanguageContext.Provider value={{language, updateLanguage: updateLanguage}}>
            {props.children}
        </LanguageContext.Provider>
    )
}