import { useContext } from 'react';
//data
import { languageData } from './locales/translations';
//mui imports
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
//styles
import { MainBox, FormContainer, LockAvatar, FormBox } from './styles/FormStyles';
//context
import { LanguageContext } from './utils/contextUtils';


function Form() {
    const { language, updateLanguage } = useContext(LanguageContext);
    const { email, password, title, rememberMe, buttonText } = languageData[language]
    return (
        <MainBox>
            <FormContainer elevation={3}>
                <LockAvatar>
                   <LockOutlinedIcon/> 
                </LockAvatar>
                <Typography variant="h5">{title}</Typography>
                <Select defaultValue='English' sx={{mt: (theme) => (theme.spacing(2))}} onChange={updateLanguage}>
                    <MenuItem value='English'>English</MenuItem>
                    <MenuItem value='French'>French</MenuItem>
                    <MenuItem value='Spanish'>Spanish</MenuItem>
                </Select>
                <FormBox component='form'>
                    <FormControl margin="normal" required fullWidth>
                        <InputLabel htmlFor='email'>{email}</InputLabel>
                            <Input fullWidth id='email' name='email' autoFocus/>
                    </FormControl>
                    <FormControl margin="normal" required fullWidth>
                        <InputLabel htmlFor='password'>{password}</InputLabel>
                            <Input fullWidth id='password' name='password' autoFocus/>
                    </FormControl>
                    <FormControlLabel control={<Checkbox color='primary'/>} label={rememberMe}/>
                    <Button color='primary' type='submit' variant='contained' fullWidth sx={{mt: (theme) => (theme.spacing(3))}}>{buttonText}</Button>
                </FormBox>
            </FormContainer>
        </MainBox>
    )
}

export default Form;