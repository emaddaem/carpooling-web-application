import React from 'react'
import { LightModeOutlined, DarkModeOutlined } from '@mui/icons-material'
import { AppBar, Box, IconButton, Toolbar, useTheme } from '@mui/material'
import FlexBetween from 'components/FlexBetween'
import { useDispatch } from 'react-redux'
import { setMode } from 'state'
import profile from 'assets/profile.jfif'

const Navbar = () => {
    const dispatch = useDispatch();
    const theme = useTheme();
    return (
        <AppBar
            sx={{
                position: 'static',
                background: theme.palette.mode === 'dark' ? theme.palette.primary[500] : theme.palette.secondary[500],
                boxShadow: 'none',
                height: '60px',
                display: 'flex',
                justifyContent: 'center',
                pr: '10px'
            }}
        >
            <Toolbar sx={{justifyContent:'space-between'}}>
                <FlexBetween
                    sx={{
                        width:'100%',
                        color: theme.palette.secondary[200]
                    }}
                >
                    <Box></Box>
                    <FlexBetween>
                        <IconButton onClick={() => dispatch(setMode())}>
                            {theme.palette.mode === 'light' ? (
                                    <DarkModeOutlined sx={{ fontSize: '20px' }} />
                                ):(
                                    <LightModeOutlined sx={{ fontSize: '20px' }} />
                                )
                            }
                        </IconButton>
                        <Box
                            component='img'
                            alt='Profile Img'
                            src={profile}
                            borderRadius='50%'
                            width='30px'
                            height='30px'
                            sx={{
                                objectFit: 'cover',
                                marginInline: '20px 10px'
                            }}
                        />
                        <Box fontSize='18px' fontWeight='bold'>Ikarnade Reda</Box>
                    </FlexBetween>
                </FlexBetween>
            </Toolbar>
        </AppBar>
    )
}

export default Navbar