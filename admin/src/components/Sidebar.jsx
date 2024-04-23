import React, { useEffect, useState } from 'react'
import { useTheme } from '@emotion/react';
import { useLocation, useNavigate } from 'react-router-dom'
import { Box, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import logo from 'assets/logo.png'
import { Home } from '@mui/icons-material';
import { ArrowLeft } from '@mui/icons-material';

const navItems = [
    {
        text: 'Dashboard',
        icon: <Home />
    },
    {
        text: 'Passengers',
        icon: <Home />
    },
    {
        text: 'Drivers',
        icon: <Home />
    },
    {
        text: 'Bookings',
        icon: <Home />
    },
    {
        text: 'Trips',
        icon: <Home />
    },
    {
        text: 'Vehicles',
        icon: <Home />
    },
    {
        text: 'My Profile',
        icon: <Home />
    },
    {
        text: 'Logout',
        icon: <Home />
    },
]

const Sidebar = ({
    isNonMobile,
    drawerWidth,
    isSidebarOpen,
    setIsSidebarOpen
}) => {
    const { pathname } = useLocation();
    const [active, setActive] = useState('');
    const theme = useTheme();
    const navigate = useNavigate();
    useEffect(() => {
        setActive(pathname.substring(1))
    }, [pathname])
    return (
        <Box component='nav'>
            {/* {isSidebarOpen && ( */}
                <Drawer 
                    open={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    variant='persistent'
                    anchor='left'
                    sx={{
                        width: isSidebarOpen ? drawerWidth : '60px',
                        '& .MuiDrawer-paper': {
                            width: isSidebarOpen ? drawerWidth : '60px',
                            background: theme.palette.mode === 'dark' ? theme.palette.primary[500] : theme.palette.secondary[500],
                            borderWidth: isNonMobile ? 0 : '2px',
                            display: 'grid',
                            gridTemplateRows: 'auto 1fr auto',
                            visibility: !isSidebarOpen && 'visible !important',
                            transform: !isSidebarOpen && 'translateX(0) !important'
                        },
                    }}
                >
                    <Box width='100%'>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: isSidebarOpen ? 'start' : 'center',
                            gap: '.85rem',
                            pl: isSidebarOpen ? '25px' : '0px',
                            height: '60px',
                        }}>
                            <Box
                                component='img'
                                alt='Carpooling-logo'
                                width='30px'
                                height='30px'
                                borderRadius='50%'
                                src={logo}
                                sx={{
                                    objectFit: 'cover',
                                    objectPosition: 'center'
                                }}
                            />
                            {isSidebarOpen && <Typography variant='h4'>Carpo-Cars</Typography>}
                        </Box>
                    </Box>
                    <Box width='100%'>
                        <List>
                            {navItems.map(({ text, icon }) => {
                                const lcText = text.toLowerCase();
                                return (
                                    <ListItem key={text} disablePadding
                                    sx={{
                                        width: isSidebarOpen ? '90%' : '80%',
                                        m: ' 12.5px auto',
                                        boxSizing: 'border-box'
                                    }}
                                    >
                                        <ListItemButton
                                            onClick={() => {
                                                navigate(`/${lcText}`);
                                                setActive(lcText);
                                            }}
                                            sx={{
                                                height: '45px',
                                                borderRadius: '10px',
                                                gap: '15px',
                                                fontWeight: 'bold',
                                                padding: !isSidebarOpen ? 0 : '',
                                                display: !isSidebarOpen ? 'flex' : '',
                                                justifyContent: !isSidebarOpen ? 'center' : '',
                                                alignItems: !isSidebarOpen ? 'center' : '',
                                                backgroundColor:
                                                active === lcText
                                                    ? (theme.palette.mode === 'dark' ? theme.palette.secondary[500] : theme.palette.primary[500])
                                                    : "transparent",
                                                color:
                                                active === lcText
                                                    ? (theme.palette.mode === 'dark' ? theme.palette.primary[500] : theme.palette.secondary[500])
                                                    : (theme.palette.mode === 'dark' ? theme.palette.secondary[500] : theme.palette.primary[500]),
                                            }}
                                        >
                                            <ListItemIcon
                                                sx={{
                                                    minWidth: 'fit-content',
                                                    color: active === lcText
                                                        ? (theme.palette.mode === 'dark' ? theme.palette.primary[500] : theme.palette.secondary[500])
                                                        : (theme.palette.mode === 'dark' ? theme.palette.secondary[500] : theme.palette.primary[500]),
                                                    '& .css-havevq-MuiSvgIcon-root': {
                                                        width: isSidebarOpen ? '23px' : '30px',
                                                        height: isSidebarOpen ? '23px' : '30px',
                                                    }
                                                }}
                                            >
                                                {icon}
                                            </ListItemIcon>
                                            {isSidebarOpen &&
                                                (<ListItemText
                                                    primary={text}
                                                    sx={{
                                                        mb: '0px',
                                                        fontWeight: '700',
                                                        '& .css-1mxduwu-MuiTypography-root': {
                                                            fontWeight: active === lcText && '700'
                                                        }
                                                    }} 
                                                />)
                                            }
                                        </ListItemButton>
                                    </ListItem>
                                );
                            })}
                        </List>
                    </Box>
                    <IconButton
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        width='100%'
                        height='48px'
                        sx={{
                            color: theme.palette.mode === 'dark' ? theme.palette.primary[500] : theme.palette.secondary[500],
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderRadius: '0',
                            backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[200] : theme.palette.primary[500],
                            '&:hover': {
                                backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[200] : theme.palette.primary[500],
                            }
                        }}
                    >
                        <ArrowLeft />
                    </IconButton>
                </Drawer>
            {/* )} */}
        </Box>
    )
}

export default Sidebar