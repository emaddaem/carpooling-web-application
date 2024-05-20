import React, { useState } from 'react'
import { Box, MenuItem, Select, useTheme } from '@mui/material'
import Header from 'components/Header'
import SmallBox from 'components/SmallBox'
import BoxPieChart from 'components/BoxPieChart'
import { AddLocationAltOutlined, CheckBoxOutlined, CurrencyExchangeOutlined, GroupAddOutlined } from '@mui/icons-material'
import FlexBetween from 'components/FlexBetween'
import BarChart from 'components/BarChart'
import LineChartNivo from 'components/LineChartNivo'
import MiddlePieChart from 'components/MiddlePieChart'
import { useGetDashboardQuery } from 'state/api'
import { format } from 'date-fns'
import img1 from 'assets/revenue100.png'
import img2 from 'assets/revenue25.png'
import img11 from 'assets/revenue100-white.png'
import img22 from 'assets/revenue25-white.png'

const Dashboard = ({token}) => {
    const theme = useTheme()
    const [yearPassengers, setYearPassengers] = useState('2024')
    const [yearRevenue, setYearRevenue] = useState('2024')
    const { data, isLoading } = useGetDashboardQuery({token})
    const tinyItems = data?.myDashboard?.tinyItems[0];
    const {
        BookingApprovedThisMonth,
        BookingApprovedPreviousMonth,
        CreatedTripsThisMonth,
        CreatedTripsPreviousMonth,
        PassengersAddedThisMonth,
        PassengersAddedPreviousMonth,
        RevenueThisMonth,
        RevenuePreviousMonth,
        UsersAddedThisYear,
        TripsCreatedThisYear,
        RevenueTotalThisYear,
        RevenueTotalPreviousYear,
    } = !isLoading && tinyItems
    const data5 = [{
            id: "thisYear",
            label: "thisYear",
            value: !isLoading && RevenueTotalThisYear,
            color: "purple"
        }, {
            id: "PreviousYear",
            label: "PreviousYear",
            value: !isLoading && RevenueTotalPreviousYear,
            color: "#80008059"
        },
    ]
    const data6 = [{
            value: !isLoading && (RevenueTotalThisYear * 25) / 100,
            color: "green"
        },{
            value: !isLoading && (RevenueTotalPreviousYear * 25) / 100,
            color: "#00800059"
        },
    ]
    const colorsDriver = ['#ffff0030', '#ffa50030', '#80008030', '#00800030', '#0000ff30']
    const topDrivers = !isLoading && data?.myDashboard?.topDrivers
    let top_5_Drivers;
    if(!isLoading) {
        top_5_Drivers = topDrivers.map((item, index) => ({
            ...item,
            Color: colorsDriver[index]
        }))
    }
    const bgColor = theme.palette.mode === 'dark' ? theme.palette.primary.secMain : theme.palette.secondary.main
    const border_bgColor = { background: bgColor, borderRadius:'10px' }
    console.log(data?.myDashboard?.barChartRevenue.find(item => Object.keys(item)[0] === yearRevenue));
    return (
        <Box flexGrow={1} p='0 48px'>
            <Header title='Analytics' token={token} />
            <Box
                className='gr gap_15'
                mt='20px'
                gridTemplateColumns='repeat(4, minmax(148px, 1fr))'
                gridTemplateRows='repeat(2, 128px)'
            >
                <SmallBox
                    title ='Bookings'
                    icon = {<CheckBoxOutlined className='stk_w' sx={{width:'27px', height:'27px', stroke: bgColor}} />}
                    value = {!isLoading && BookingApprovedThisMonth + 105}
                    pourcent = {!isLoading && (((
                            BookingApprovedThisMonth
                            - BookingApprovedPreviousMonth)
                            / BookingApprovedPreviousMonth)
                            * 100
                        )
                    }
                />
                <SmallBox
                    title ='Passengers'
                    icon = {<GroupAddOutlined className='stk_w' sx={{width:'25px', height:'25px', stroke: bgColor}} />}
                    value = {!isLoading && PassengersAddedThisMonth + 254}
                    pourcent = {!isLoading && (((
                            PassengersAddedThisMonth
                            - PassengersAddedPreviousMonth)
                            / PassengersAddedPreviousMonth)
                            * 100
                        )
                    }
                />
                <BoxPieChart
                    title ='Trips'
                    value = {!isLoading && TripsCreatedThisYear +552}
                    data={!isLoading ? data?.myDashboard?.pieChartTrips : []}
                    colors={["#fbbb13", "#fadb7b", "#faf2dc"]}
                />
                <BoxPieChart
                    title ='Users'
                    value = {!isLoading && UsersAddedThisYear + 352}
                    data={!isLoading ? data?.myDashboard?.pieChartUsers : []}
                    colors={["#3b73fa", "#83a3fb"]}
                />
                <SmallBox
                    title ='Trips'
                    icon = {<AddLocationAltOutlined className='stk_w' sx={{width:'27px', height:'27px', stroke: bgColor}} />}
                    value = {!isLoading && CreatedTripsThisMonth + 141}
                    pourcent = {!isLoading && (((
                            CreatedTripsThisMonth
                            - CreatedTripsPreviousMonth)
                            / CreatedTripsPreviousMonth)
                            * 100
                        )
                    }
                />
                <SmallBox
                    title ='Revenue'
                    icon = {<CurrencyExchangeOutlined className='stk_w' sx={{width:'25px', height:'25px', stroke: bgColor}} />}
                    value = {!isLoading && !RevenueThisMonth ? 0 : (RevenueThisMonth + 2235)}
                    pourcent = {!isLoading && (RevenueThisMonth || RevenuePreviousMonth) === null ? 0 :  (((
                            RevenueThisMonth
                            - RevenuePreviousMonth)
                            / RevenuePreviousMonth)
                            * 100
                        )
                    }
                />
            </Box>
            <Box className='gr gtc_2fr gap_15'
                sx={{
                    gridTemplateRows: '500px',
                    marginBlock: '15px'
                }}
            >
                <Box className='gr gtr_2fr gap_15'>
                    <Box className='gr gap_20 brad_10'
                        sx={{
                            background: bgColor,
                            gridTemplateRows: '10% 1fr',
                            p: '15px 5px 10px 0px'
                        }}
                    >
                        <FlexBetween paddingInline='20px 5px'>
                            <Box>Revenu</Box>
                            <Box>
                                {!isLoading && (
                                    <Select defaultValue={yearRevenue}
                                        sx={{
                                            '& .MuiOutlinedInput-input': {
                                                p:'0px 35px 0px 0'
                                            },
                                            '& .MuiOutlinedInput-notchedOutline':  {
                                                border: 'none'
                                            }
                                        }}
                                        onChange={(e) => setYearRevenue(e.target.value)}
                                    >
                                        {data?.myDashboard?.barChartRevenue.map((item) => (
                                            Object.keys(item).map((year) => (
                                                <MenuItem key={year} value={year}>{year}</MenuItem>
                                            ))
                                        ))}
                                    </Select>)
                                }
                            </Box>
                        </FlexBetween>
                        <Box width="calc(100% - 12.5px)">
                            <BarChart data={data?.myDashboard?.barChartRevenue.find(item => Object.keys(item)[0] === yearRevenue)?.[yearRevenue] ?? []} />
                        </Box>
                    </Box>
                    <Box className='gr gap_20 brad_10'
                        sx={{
                            background: bgColor,
                            gridTemplateRows: '10% 1fr',
                            p: '15px 5px 10px 0px'
                        }}
                    >
                        <FlexBetween paddingInline='20px 5px'>
                            <Box>Passengers</Box>
                            <Box>
                            {!isLoading && (
                                <Select
                                    defaultValue={yearPassengers}
                                    sx={{
                                        '& .MuiOutlinedInput-input': {
                                            p: '0px 35px 0px 0'
                                        },
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            border: 'none'
                                        }
                                    }}
                                    onChange={(e) => setYearPassengers(e.target.value)}
                                >
                                    {data?.myDashboard?.lineChartPassengers.map(({ id }) => (
                                        <MenuItem key={id} value={id}>{id}</MenuItem>
                                    ))}
                                </Select>
                            )}
                            </Box>
                        </FlexBetween>
                        <Box width="calc(100% - 12.5px)" height='calc(100% - 8px)'>
                            <LineChartNivo data={!isLoading ? data?.myDashboard?.lineChartPassengers.filter(item => item.id === yearPassengers) : []} />
                        </Box>
                    </Box>
                </Box>
                <Box className='gr gap_15' sx={{ gridTemplateRows: '3.5fr 6.5fr' }} >
                    <Box className='gr gtc_2fr gap_15'>
                        <MiddlePieChart
                            data={data5}
                            title='Total'
                            dollar={!isLoading && RevenueTotalThisYear}
                            pourcent={!isLoading && (((RevenueTotalThisYear - RevenueTotalPreviousYear) / RevenueTotalPreviousYear) * 100)}
                            src={theme.palette.mode === 'dark' ? img11 : img1}
                            bg={border_bgColor}
                        />
                        <MiddlePieChart
                            data={data6}
                            title='Revenue'
                            dollar={!isLoading && (RevenueTotalThisYear * 25) / 100}
                            pourcent={!isLoading && (((RevenueTotalThisYear - RevenueTotalPreviousYear) / RevenueTotalPreviousYear) * 100)}
                            src={theme.palette.mode === 'dark' ? img22 : img2}
                            bg={border_bgColor}
                        />
                    </Box>
                    <Box className='fl fldc ovh brad_10 p10_15' sx={{background: bgColor}}>
                        <Box className='fl aic fw_bold pl_15' height='45px'>Drivers order</Box>
                        <Box className='fl fldc jcsa h100f'>
                            <Box className='gr aic fsz_12 gtc_25_20_20_20_15 brad_50 pl_15 ttc' height='34px' sx={{color: '#666666'}}>
                                <Box>profil</Box>
                                <Box>phone</Box>
                                <Box>createdAt</Box>
                                <Box>nationality</Box>
                                <Box>price</Box>
                            </Box>
                            {!isLoading && top_5_Drivers && top_5_Drivers.map(({FirstName, LastName, Avatar, CreatedAt, PhoneNumber, Nationality, TotalPrice, Color}) => {
                                return (
                                    <Box className='gr aic fsz_12 gtc_25_20_20_20_15 pl_15 brad_50' height='37px' sx={{background: Color, color: theme.palette.mode === 'dark' && '#ffffffe3'}}>
                                        <Box className='fl aic'>
                                            <Box className='obfit_cover brad_50f w_25 h_25 mr_10' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${Avatar}`} alt={FirstName}/>
                                            <Box>{LastName}</Box>
                                        </Box>
                                        <Box>{PhoneNumber}</Box>
                                        <Box>{format(CreatedAt, 'dd MMM yyyy')}</Box>
                                        <Box>{Nationality}</Box>
                                        <Box>${TotalPrice}</Box>
                                    </Box>
                                )
                            })}
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Dashboard