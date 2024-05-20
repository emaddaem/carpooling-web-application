import React from 'react';
import { Box, useTheme } from '@mui/material';
import { BarChart as BarChartt, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


const BarChart = ({data}) => {
    const theme = useTheme()
    const tooltipStyle = {
        display: 'grid',
        p: '10px',
        borderRadius: '6px',
        fontFamily: 'serif',
        background: theme.palette.mode === 'dark' ? theme.palette.primary[600] :  theme.palette.secondary.main,
    }
    const CustomTooltip = ({active, payload, label}) => {
        if(active && payload && payload.length) {
            return (
                <Box sx={{...tooltipStyle}}>
                    <p  style={{fontWeight: 'bold'}}>{label}</p>
                    <p style={{display: 'flex'}}>
                        revenu:<span style={{marginLeft: '4px'}}>${payload[0].value}</span>
                    </p>
                </Box>
            )
        }
    }
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChartt
                width={300}
                height={300}
                data={data}
                margin={{
                    top: 0,
                    right: 0,
                    left: 0,
                    bottom: 0,
                }}
                barSize={10}
            >
                <XAxis strokeWidth='0px' tick={{ fontSize: 11 }} dataKey="name" scale="point" padding={{ left: 10, right: 10 }} />
                <YAxis strokeWidth='0px' tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                {/* <Legend /> */}
                <CartesianGrid strokeDasharray="1 1" strokeOpacity={0} />
                <Bar dataKey="pv" fill="#044eaf" radius={[10,10,0,0]} background={{ fill: theme.palette.mode === 'dark' ? '#eee' : '#dbdbdbb0' }} />
            </BarChartt>
        </ResponsiveContainer>
    )
}

export default BarChart