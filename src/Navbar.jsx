
//MUI imports
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
//styles
import { MaterialUISwitch, SearchContainer, SearchIconWrapper, StyledInputBase } from './styles/NavbarStyles';



function Navbar () {
    return (
        <Box>
            <AppBar position='static' color='primary'>
                <Toolbar>
                    <Typography component='span'>🇫🇷</Typography>
                    <Typography variant='h6' color='inherit' sx={{display: { xs: 'none', sm: 'block' }}}>App Title</Typography>
                    <IconButton color='inherit' sx={{marginLeft: '-12', marginRight: '20'}}>
                        <MaterialUISwitch sx={{ m: 1 }} />
                    </IconButton>
                    {/* grow div */}
                    <Box sx={{flexGrow: '1'}}/>
                    <SearchContainer>
                        <SearchIconWrapper>
                            <SearchIcon />
                        </SearchIconWrapper>
                        <StyledInputBase
                        placeholder="Search…"
                        inputProps={{ 'aria-label': 'search' }}
                        />
                    </SearchContainer>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Navbar;