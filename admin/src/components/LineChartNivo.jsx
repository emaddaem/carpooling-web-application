import React from 'react'
import { ResponsiveLine } from '@nivo/line'
import { useTheme } from '@mui/material'
import { linearGradientDef } from '@nivo/core'

const LineChartNivo = ({data}) => {
    const theme = useTheme()
    return (
        <ResponsiveLine
            data={data}
            theme={{
                axis: {
                    domain: {
                        line: {
                            stroke: 'transparent'
                        }
                    },
                    legend: {
                        text: {
                            fill: "#fcf9f699"
                        }
                    },
                    ticks: {
                        line: {
                            stroke: 'transparent',
                            strokeWidth: 1,
                        },
                        text: {
                            fill: '#666666',
                        }
                    },
                },
                legends: {
                    text: {
                        fill: theme.palette.secondary[200]
                    }
                },
                tooltip: {
                    container: {
                        color: theme.palette.mode === 'dark' ? theme.palette.secondary.main : theme.palette.primary.main,
                        background: theme.palette.mode === 'dark' ? theme.palette.primary[600] : theme.palette.secondary.main
                    },
                },
            }}
            margin={{ top: 10, right: 10, bottom: 30, left: 50 }}
            xScale={{ type: 'point' }}
            yScale={{
                type: 'linear',
                min: 'auto',
                max: 'auto',
                stacked: true,
                reverse: false
            }}
            yFormat=" >-.2f"
            axisTop={null}
            curve='monotoneX'
            axisRight={null}
            axisBottom={{
                tickSize: 5,
                tickPadding: 5,
                tickRotation: 0,
                legend: 'transportation',
                legendOffset: 36,
                legendPosition: 'middle',
                truncateTickAt: 0
            }}
            axisLeft={{
                orient: "right",
                tickValues: 5,
                tickSize: 5,
                tickPadding: 5,
                tickRotation: 0,
                legend: "",
                legendOffset: -65,
                legendPosition: 'middle'
            }}
            enableGridX={false}
            enableGridY={false}
            pointSize={0}
            pointColor= {((theme.palette.mode === 'dark' ? theme.palette.primary.secMain : theme.palette.secondary.main))}
            pointBorderWidth={1}
            lineWidth={1}
            pointBorderColor={{ from: 'serieColor' }}
            pointLabelYOffset={-12}
            enableArea={true}
            useMesh={true}
            enablePointLabel={false}
            colors={'purple'}
            defs={[
                linearGradientDef('gradientId', [
                    { offset: 0, color: "purple" },
                    { offset: 100, color: '#80008061' },
                ]),
            ]}
            fill={[
                { match: { label: 'lineChartPassengers' }, id: 'gradientId' },
            ]}
            legends={undefined}
        />
    )
}

export default LineChartNivo