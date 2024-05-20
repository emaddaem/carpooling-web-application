import React, { useEffect, useState } from 'react'
import { Box, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import shortLogo from 'assets/shortLogo.png'
import logo from 'assets/logo.png'
import { ChevronLeftOutlined, ChevronRightOutlined, Dashboard, DirectionsCar, Event, GraphicEq, GroupWorkOutlined, LogoutOutlined, Settings,  } from '@mui/icons-material'
import { useTheme } from '@emotion/react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLogoutHook } from 'hooks/useLogoutHook'
import { format } from 'date-fns'

const navItems = [
    {
        text: 'Analytics',
        icon: <Dashboard />
    },
    {
        text: 'Bookings',
        icon: <Event />
    },
    {
        text: 'Trips',
        icon: <DirectionsCar />
    },
    {
        text: 'Passengers',
        icon: <GraphicEq />
    },
    {
        text: 'Drivers',
        icon: <GroupWorkOutlined />
    },
    // {
    //     text: 'Comments',
    //     icon: <ChevronRightOutlined />
    // },
    {
    },
    {
        text: 'Profile',
        icon: <Settings />
    },
    {
        text: 'Sign Out',
        icon: <LogoutOutlined />
    },
]

const Sidebar = ({
    drawerWidth,
    isSidebarOpen,
    setIsSidebarOpen,
    isNonMobile,
    token
}) => {
    const { pathname } = useLocation();
    const [active, setActive] = useState("");
    const navigate = useNavigate();
    const theme = useTheme();
    useEffect(() => {
        setActive(pathname.substring(1));
    }, [pathname]);
    const bgColor = theme.palette.mode === 'dark' && theme.palette.primary.secMain;
    const { LogOut } = useLogoutHook()
    return (
        <Box component='nav'>
            <Drawer
                open={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                variant='persistent'
                anchor='left'
                sx={{
                    width: isSidebarOpen ? drawerWidth : '60px',
                    '& .MuiDrawer-paper': {
                        width: isSidebarOpen ? drawerWidth : '60px',
                        visibility: !isSidebarOpen && 'visible !important',
                        transform: !isSidebarOpen && 'translateX(0) !important',
                        display: 'grid',
                        gridTemplateRows: 'auto 1fr auto',
                        background: bgColor
                    },
                }}
            >
                <Box width='100%' height='78px' sx={{display:'flex', alignItems:'center'}}>
                    <Box
                        component='img'
                        src={isSidebarOpen ? logo : shortLogo}
                        alt='logo-carpooling'
                        sx={{
                            width: isSidebarOpen ? '158px' : '26px',
                            pl: isSidebarOpen ? '20px' : '0',
                            marginInline: !isSidebarOpen && 'auto'
                        }}
                    />
                </Box>
                <Box>
                    <List>
                        {navItems.map(({ text, icon }) => {
                            if(!text) {
                                return <Box width='100%' height='1px' sx={{background: theme.palette.mode === 'dark' ? '#303032' : '#e0e0e0', mt: '12.5px', mb:'20px'}}></Box>
                            }
                            const lcText = text.toLowerCase();
                            return (
                            <ListItem key={text} disablePadding>
                                <ListItemButton
                                    onClick={async () => {
                                        if(text === 'Sign Out') {
                                            const dateLogout = {
                                                LastLogOut: format(new Date(), 'yyyy-MM-dd HH:mm:ss')
                                            }
                                            await LogOut({data: dateLogout, token});
                                            navigate('/login')
                                        }else {
                                            navigate(`/${lcText}`);
                                            setActive(lcText);
                                        }
                                    }}
                                    sx={{
                                        p: '0px',
                                        pl: isSidebarOpen ? '25px' : '0',
                                        paddingBlock: '5px',
                                        mb: '12.5px',
                                        background: (active === lcText) && (theme.palette.mode === 'dark' ? '#2f2f32' : '#e5e5e5e0')
                                    }}
                                >
                                    <ListItemIcon sx={{
                                        '& .css-havevq-MuiSvgIcon-root': {
                                            fontSize: !isSidebarOpen && '25px',
                                            marginInline: !isSidebarOpen && 'auto',
                                        }}}>
                                        {icon}
                                    </ListItemIcon>
                                    {isSidebarOpen && <ListItemText primary={text} />}
                                </ListItemButton>
                            </ListItem>
                            );
                        })}
                    </List>
                </Box>
                <Box sx={{
                    width: '100%',
                    height: '38px',
                }}>
                    <IconButton sx={{width: '100%', borderRadius: '0'}} onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        <ChevronLeftOutlined />
                    </IconButton>
                </Box>
            </Drawer>
        </Box>
    )
}

export default Sidebar