
import { useContext } from 'react';
//data
import { languageData } from './locales/translations';
//MUI imports
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
//styles
import { MaterialUISwitch, SearchContainer, SearchIconWrapper, StyledInputBase } from './styles/NavbarStyles';
//contexts
import { ThemeContext, LanguageContext } from './utils/contextUtils';



function Navbar () {
    const { isDarkMode, toggleTheme } = useContext(ThemeContext);
    const { language } = useContext(LanguageContext);
    const { appTitle, searchBar, flag } = languageData[language]
    return (
        <Box>
            <AppBar position='static' color={ isDarkMode ? 'default' : 'primary'}>
                <Toolbar>
                    <Typography component='span' sx={{mx: 2}}>{flag}</Typography>
                    <Typography variant='h6' color='inherit' sx={{display: { xs: 'none', sm: 'block' }}}>{appTitle}</Typography>
                    <IconButton color='inherit' sx={{marginLeft: '-12', marginRight: '20'}}>
                        <MaterialUISwitch sx={{ m: 1 }} onChange={toggleTheme}/>
                    </IconButton>
                    {/* grow div */}
                    <Box sx={{flexGrow: '1'}}/>
                    <SearchContainer sx={{mr: 2}}>
                        <SearchIconWrapper>
                            <SearchIcon />
                        </SearchIconWrapper>
                        <StyledInputBase
                        placeholder={searchBar}
                        inputProps={{ 'aria-label': {searchBar} }}
                        />
                    </SearchContainer>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Navbar;