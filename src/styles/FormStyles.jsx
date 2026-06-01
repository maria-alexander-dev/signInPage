import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Avatar from "@mui/material/Avatar";

export const MainBox = styled(Box)(({ theme }) => ({
  width: 'auto',
  marginLeft: theme.spacing(3),
  marginRight: theme.spacing(3),
    [theme.breakpoints.up('sm')]: {
        width: 400,
        marginLeft: 'auto',
        marginRight: 'auto'
    }

}));

export const FormContainer = styled(Paper)(({theme}) => ({
    marginTop: theme.spacing(8),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: `${theme.spacing(2)} ${theme.spacing(3)} ${theme.spacing(3)}`

}))

export const LockAvatar = styled(Avatar)(({theme}) => ({
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main
}))

export const FormBox = styled(Box)(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(3)

}));