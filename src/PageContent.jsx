import { useContext } from 'react';
import { ThemeContext } from './utils/contextUtils';
import Box from '@mui/material/Box';


function PageContent (props) {
    const { isDarkMode } = useContext(ThemeContext)
    return (
        <Box sx={{backgroundColor: isDarkMode ? 'black' : 'white', height: '100vh', width: '100vw'}}>
            {props.children}
        </Box>
    )
}

export default PageContent;