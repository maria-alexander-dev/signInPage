import { ThemeContext } from "../utils/contextUtils";
import useToggle from "../hooks/useToggleState";


export function ThemeProvider(props) {
    const [isDarkMode, toggle] = useToggle(false);
    
    const toggleTheme = () => {
        toggle(isDarkMode)
    }
    return (
        <ThemeContext.Provider value={{isDarkMode, toggleTheme: toggleTheme}}>
            {props.children}
        </ThemeContext.Provider>
    )
}



