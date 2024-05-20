import { useTheme } from '@mui/material';
import { ResponsivePie } from '@nivo/pie';
import React from 'react'

const PieChart = ({data, colors = false, isSmall = false}) => {
    const theme = useTheme()
    const bgColor = theme.palette.mode === 'dark' ? theme.palette.secondary.main : theme.palette.primary.main;
    if(colors){
        data = data.map((item, index) => ({
            ...item,
            color: colors[index] 
        }))
    }
    return (
        <ResponsivePie
            data={data}
            margin={{ top: 0, right: 0, bottom: 0, left: isSmall ? 0 : 80 }}
            colors={{ datum: 'data.color' }}
            innerRadius={isSmall ? 0.85 : 0.6}
            startAngle={-38}
            endAngle={360}
            padAngle={isSmall ? 0 : 2}
            cornerRadius={isSmall ? 0 : 1}
            activeOuterRadiusOffset={0}
            isInteractive={!isSmall}
            borderWidth={0}
            borderColor={{
                from: 'color',
                modifiers: [
                    [
                        'darker',
                        1
                    ]
                ]
            }}
            theme={{
                tooltip: {
                    container: {
                        color: theme.palette.mode === 'dark' ? theme.palette.secondary.main : theme.palette.primary.main,
                        background: theme.palette.mode === 'dark' ? theme.palette.primary[600] : theme.palette.secondary.main
                    },
                },
            }}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="transparent"
            arcLinkLabelsThickness={0}
            arcLinkLabelsColor={{ from: 'color' }}
            arcLabelsSkipAngle={10}
            arcLabelsTextColor='transparent'
            legends={!isSmall ? [
                {
                    anchor: 'top',
                    direction: 'column',
                    justify: false,
                    translateX: -97,
                    translateY: 65,
                    itemsSpacing: 3,
                    itemWidth: 100,
                    itemHeight: 18,
                    itemTextColor: bgColor,
                    itemDirection: 'left-to-right',
                    itemOpacity: 1,
                    symbolSize: 12,
                    symbolShape: 'square',
                    effects: [
                        // {
                        //     on: 'hover',
                        //     style: {
                        //         itemTextColor: '#000'
                        //     }
                        // }
                    ]
                }
            ] : undefined}
        />
    )
}

export default PieChart