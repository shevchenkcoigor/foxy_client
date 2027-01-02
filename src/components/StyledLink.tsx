import { styled } from '@mui/material';
import { Link } from 'react-router-dom';

export const StyledLink = styled(Link)(({ theme }) => ({
    color: theme.palette.primary.main,
    textDecoration: 'none', // Optional: removes underline from links
    '&:hover': {
        textDecoration: 'underline', // Optional: adds underline on hover
    },
}));
