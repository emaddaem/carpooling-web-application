import React from 'react'
import { Box, Typography } from '@mui/material'
import { useTheme } from '@emotion/react'
import PieChart from './PieChart'

const BoxPieChart = ({title, value, data, colors}) => {
    const theme = useTheme()
    return (
        <Box sx={{
            background: theme.palette.mode === 'dark' ? theme.palette.primary.secMain : theme.palette.secondary.main,
            borderRadius: '10px',
            padding: '10px 5px 10px 15px',
            display: 'grid',
            gridTemplateRows: '30px 48px 15px 1fr',
            gap: '5px',
            gridRow: 'span 2',
        }}>
            <Box className='fl aic'>{title}</Box>
            <Typography className='fl aic' variant='h3' fontSize='30px' >{value}</Typography>
            <Box className='fl aic' fontSize='11px' color={theme.palette.grey[500]}>last year</Box>
            <Box className='fl aic' width='calc(100% - 7px)' height='calc(100% - 20px)'>
                <PieChart className='w_100f h_100f' data={data} colors={colors} />
            </Box>
        </Box>
    )
}

export default BoxPieChart;