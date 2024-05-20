import React, { useState } from 'react'
import { Box, Button, IconButton, Typography, useMediaQuery } from '@mui/material'
import { ChevronRightOutlined, DarkModeOutlined, EmailOutlined, LightModeOutlined, PasswordOutlined } from '@mui/icons-material'
import { useDispatch } from 'react-redux'
import { useTheme } from '@emotion/react'
import { setMode } from 'state'
import { Link, useNavigate } from 'react-router-dom'
import shortLogo from 'assets/shortLogo.png'
import { useLoginHook } from 'hooks/useLoginHook'

const Login = () => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const isNonMobile = useMediaQuery('(min-width: 600px)');
    const [email, setEmail] = useState('reda.ikarnade@uit.ac.ma');
    const [password, setPassword] = useState('Reda@123');
    const [modeIcon, setModeIcon] = useState(true);
    const { LogIn, error, isLoading } = useLoginHook();
    const navigate = useNavigate();
    const flexCenter = {
        display: 'flex',
        alignItems:'center',
        justifyContent:'center'
    }
    const colorMode = theme.palette.mode === 'dark' ? '#fdfdfdb0' : theme.palette.primary.main
    const borderColor = theme.palette.mode === 'dark' ? '#ffffff4a' : '#11111d87'
    const handleSubmit = async (e) => {
        e.preventDefault();
        const isLogin = await LogIn(email, password);
        if(isLogin) {
            navigate('/')
        }
    }
    return (
        <Box
            height='100vh'
            position='relative'
            sx={{
                background: theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.grey[900]
            }}
        >
            <IconButton sx={{
                    position: 'absolute',
                    top: '15px',
                    right: isNonMobile ? '45px' : '25px',
                }}
                onClick={() => {
                    setModeIcon(!modeIcon)
                    dispatch(setMode())
                }
            }>
                {modeIcon ? (<LightModeOutlined />) : (<DarkModeOutlined />)}
            </IconButton>
            <Box height='100%' sx={{...flexCenter}}>
                <Box width='350px' 
                    sx={{
                        ...flexCenter,
                        flexDirection: 'column',
                        gap: '25px',
                        p: '45px 25px',
                        borderRadius: '5px',
                        background: theme.palette.mode === 'dark' ? theme.palette.primary.secMain : theme.palette.secondary.main
                    }}
                >
                    <Box
                        component='img'
                        src={shortLogo}
                        alt='Short Logo'
                        sx={{width:'50px'}}
                    />
                    <Box
                        width='100%'
                        sx={{
                            ...flexCenter,
                            flexDirection: 'column'
                        }}
                    >
                        <Typography variant='h2'>Welcome back!</Typography>
                        <Box
                            textAlign='center'
                            fontSize='12px'
                            color={theme.palette.mode === 'dark' ? theme.palette.grey[500] : theme.palette.primary.main}
                        >
                            Please login to BlaBaCar with your email address
                        </Box>
                    </Box>
                    <Box
                        width='100%'
                        sx={{
                            display: 'grid',
                            gridTemplateRows: '1fr 1fr 15px',
                            gap: '20px'
                        }}
                    >
                        <Box height='45px'
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: '15% 1fr',
                                border: `1px solid ${email === '' ? borderColor : colorMode}`
                            }}
                        >
                            <Box
                                sx={{
                                    ...flexCenter,
                                    borderRight: `1px solid ${email === '' ? borderColor : colorMode}`
                                }}
                            >
                                <EmailOutlined sx={{
                                        color: email === '' ? borderColor : colorMode
                                    }}
                                />
                            </Box>
                            <input
                                type='email'
                                value={email}
                                width='100%'
                                height='100%'
                                placeholder='Enter your email address'
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    color: colorMode,
                                    paddingLeft: '15px'
                                }} 
                            />
                        </Box>
                        <Box height='45px'
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: '15% 1fr',
                                border: `1px solid ${password === '' ? borderColor : colorMode}`
                            }}
                        >
                            <Box sx={{
                                    ...flexCenter,
                                    borderRight: `1px solid ${password === '' ? borderColor : colorMode}`
                                }}
                            >
                                <PasswordOutlined sx={{color: password === '' ? borderColor : colorMode}}/>
                            </Box>
                            <input
                                type="password"
                                value={password}
                                width='100%'
                                height='100%'
                                placeholder="Enter your password"
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    color: colorMode,
                                    paddingLeft: '15px'
                                }}
                            />
                        </Box>
                        <Link 
                            to="./password.html"
                            style={{
                                fontSize: '11px',
                                display: 'flex',
                                justifyContent: 'flex-end',
                                position: 'relative',
                                top: '-12px'
                            }}
                        >
                            I've forgotten my password
                        </Link>
                    </Box>
                    <Button
                        disabled={isLoading}
                        sx={{
                            width: '148px',
                            height: '45px',
                            background: theme.palette.mode === 'dark' ? theme.palette.primary.main : 'rgba(17,17,29,0.04)',
                            border: `1px solid ${theme.palette.grey[800]}`,
                            pl: '10px'
                        }}
                        onClick={handleSubmit}
                    >
                        <Box
                            sx={{
                                ...flexCenter,
                                gap: '10px',
                                color: colorMode
                            }}
                        >
                            Log In 
                            <ChevronRightOutlined />
                        </Box>
                    </Button>
                    {error && <Box color='red' height='0'> {error} </Box>}
                </Box>
            </Box>
        </Box>
    )
}

export default Login;