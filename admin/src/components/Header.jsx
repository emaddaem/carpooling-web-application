import React from 'react'
import FlexBetween from './FlexBetween'
import { Box, IconButton, Typography, useTheme } from '@mui/material'
import { DateRangeOutlined, DarkModeOutlined, LightModeOutlined, ToggleOnOutlined, ToggleOffOutlined } from '@mui/icons-material'
import { useDispatch } from 'react-redux'
import { setMode } from 'state'
import { format } from 'date-fns'
import { useGetAdminQuery } from 'state/api'

const Header = ({title, token}) => {
    const theme = useTheme()
    const dispatch = useDispatch()
    const { data, isLoading } = useGetAdminQuery({token})
    const colorIcon = theme.palette.mode === 'dark' ? theme.palette.secondary.main : theme.palette.primary.main
    const bgColor = theme.palette.mode === 'dark' ? theme.palette.primary.secMain : theme.palette.secondary.main
    const strokeColor = theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.grey[900]
    return (
        <FlexBetween height='78px'>
            {/* LEFT SIDE */}
            <FlexBetween sx={{gap: '32px'}}>
                <Typography variant='h3' fontWeight='bold'>{title}</Typography>
                <FlexBetween
                    sx={{
                        gap: '15px',
                        background: bgColor,
                        paddingInline: '13px',
                        height: '23px',
                        borderRadius: '3px',
                    }}
                >
                    <Box fontSize='11px' color={colorIcon}>{!isLoading && format(data?.LastLogOut, 'dd MMM yyyy')} . {format(new Date(), 'dd MMM yyyy')}</Box>
                    <DateRangeOutlined className='stk_w' sx={{stroke: bgColor, width: '17px', color: colorIcon}} />
                </FlexBetween>
            </FlexBetween>
            {/* RIGHT SIDE */}
            <FlexBetween sx={{gap:'64px'}}>
                <FlexBetween sx={{gap:'2px'}}>
                    <LightModeOutlined className='stk_w' sx={{stroke: strokeColor, color: colorIcon}} />
                    <IconButton onClick={() => dispatch(setMode())}>
                        {theme.palette.mode === 'dark' ?
                            (
                                <ToggleOnOutlined sx={{strokeWidth: '1px', stroke: strokeColor, color: colorIcon, width:'2rem', height:'2rem'}} />
                            ):(
                                <ToggleOffOutlined sx={{strokeWidth: '1px', stroke: strokeColor, color: colorIcon, width:'2rem', height:'2rem'}} />
                            )
                        }
                    </IconButton>
                    <DarkModeOutlined className='stk_w' sx={{stroke: strokeColor, color: colorIcon}} />
                </FlexBetween>
                <FlexBetween sx={{gap: '8px'}}>
                    <Box component='img' src={isLoading ? '...' : `${process.env.REACT_APP_BASE_URL}avatar/${data?.Avatar}`} alt='profile' sx={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        objectFit: 'cover'
                    }} />
                    {/* <Typography variant='h6' sx={{fontSize: '13px'}}>{isLoading ? '...' : data?.LastName}</Typography> */}
                </FlexBetween>
            </FlexBetween>
        </FlexBetween>
    )
}

export default Header