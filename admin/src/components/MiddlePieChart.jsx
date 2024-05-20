import React from 'react'
import { Box, Typography } from '@mui/material'
import { useTheme } from '@emotion/react'
import FlexBetween from './FlexBetween'
import PieChart from './PieChart'

const MiddlePieChart = ({data, src, bg, title, dollar, pourcent}) => {
    const theme = useTheme()
    return (
        <Box p='15px 17px' sx={{...bg, display: 'grid', gridTemplateRows: '55% 10% 25% 10%'}}>
            <FlexBetween height='58px'>
                <Box className='obfit_cover' width='40px' height='40px' component='img' src={src} />
                <Box sx={{
                    position: 'relative',
                    width: '68px',
                    height: '100%',
                }}>
                    <PieChart width='100%' height='100%' data={data} isSmall={true} />
                    <Box sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        fontSize: '11px'
                    }}>{pourcent > 0 ? '+' : '-'}{pourcent && pourcent.toFixed(0)}%</Box>
                </Box>
            </FlexBetween>
            <Box className='fl aic' color={theme.palette.grey[500]} fontSize='13px'>{title}</Box>
            <Typography className='fl aic' variant='h3' marginBlock='10px'>${dollar}</Typography>
            <Box className='fl aic' color={theme.palette.grey[600]} fontSize='11px'>this year</Box>
        </Box>
    )
}

export default MiddlePieChart