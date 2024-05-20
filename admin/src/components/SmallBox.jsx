import React from 'react'
import { Box, Typography } from '@mui/material'
import { useTheme } from '@emotion/react'
import FlexBetween from './FlexBetween'
import { TrendingDownOutlined, TrendingUpOutlined } from '@mui/icons-material'

const SmallBox = ({title, icon, value, pourcent}) => {
    const theme = useTheme()
    const upORdown = pourcent > 0 ? '#00b300' : '#e32626'
    return (
        <Box sx={{
            background: theme.palette.mode === 'dark' ? theme.palette.primary.secMain : theme.palette.secondary.main,
            borderRadius: '10px',
            display: 'grid',
            padding: '5px 15px',
        }}>
            <FlexBetween>
                <Box>{title}</Box>
                {icon}
            </FlexBetween>
            <Typography variant='h3' fontSize='25px' display='flex' alignItems='center'>{value}</Typography>
            <Box fontSize='11px' color={theme.palette.grey[500]} display='flex' alignItems='center' gap='5px'>
                <Box fontSize='12px' color={upORdown} fontStyle='oblique'>{pourcent && pourcent.toFixed(2)}%</Box>
                {pourcent > 0 ? 
                    <TrendingUpOutlined width='15px' height='15px' sx={{color:upORdown, mr:'5px'}} />
                    :
                    <TrendingDownOutlined width='15px' height='15px' sx={{color:upORdown, mr:'5px'}} />
                }
                last month
            </Box>
        </Box>
    )
}

export default SmallBox;