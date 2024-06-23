import React, { useState } from 'react'
import Header from 'components/Header'
import { Box, Button, CircularProgress, MenuItem, Select, useTheme } from '@mui/material'
import { EmailOutlined, PhoneOutlined, LanguageOutlined, MaleOutlined, FemaleOutlined } from '@mui/icons-material'
import { useGetTripsQuery } from 'state/api'
import { format, formatDistanceStrict } from 'date-fns'

const Trips = ({token}) => {
    const theme = useTheme()
    const [page, setPage] = useState(0)
    const [pageSize, setPageSize] = useState(5)
    const { data, isLoading } = useGetTripsQuery({page, pageSize, token})
    console.log("🚀 ~ Trips ~ data:", data)
    const bgColor = (mode) => {
        return theme.palette.mode === mode
            ? theme.palette.primary.secMain
            : theme.palette.secondary.main
    }
    const nextPage = () => {
        if(!isLoading && data?.count >= ((page + 1) * pageSize)) {
            setPage(page + 1)
        }
    }
    const prevPage = () => {
        if (page > 0) {
            setPage(page - 1)
        }
    }
    // const StatusColor = (status) => {
    //     switch (status) {
    //         case -2:
    //             return '#ed4080'
    //         case -1:
    //             return '#ed4040'
    //         case 0:
    //             return '#edb940'
    //         case 1:
    //             return '#40ed4e'
    //         default:
    //             break
    //     }
    // }
    const StatusText = (status) => {
        switch (status) {
            case -2:
                return 'Rejected'
            case -1:
                return 'Cancel'
            case 0:
                return 'Pending'
            case 1:
                return 'Confirmed'
            default:
                break
        }
    }
    const IntervalTime = (start, end) => {
        return formatDistanceStrict(start, end, { includeSeconds: true })
    }
    const PlacesNotAllowedYet = (NumberOfPlaces) => {
        const trs = []
        for (let i = 0; i < NumberOfPlaces; i++) {
            trs.push(
                <tr  className='fl'>
                    <td className='fl aic' width='30%'>-</td>
                    <td className='fl aic' width='10%'>-</td>
                    <td className='fl aic' width='25%'>-</td>
                    <td className='fl aic' width='19%'>-</td>
                    <td className='fl aic' width='18%'>-</td>
                </tr>
            )
        }
        return trs
    }
    return (
        <Box flexGrow={1} p='0 48px'>
            <Header title='Trips' token={token} />
            <Box className='fl mb_15 mt_20 jcfe gap_15' height='42px'>
                <Select
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value)}
                    sx={{
                        background: bgColor('dark'),
                        border: 'none !important',
                        boxShadow: 'none !important',
                        outline: 'none !important',
                        '& .MuiOutlinedInput-notchedOutline':  {
                            border: 'none'
                        }
                    }}
                >
                    <MenuItem value={5}>5</MenuItem>
                    <MenuItem value={15}>15</MenuItem>
                    <MenuItem value={25}>25</MenuItem>
                    <MenuItem value={50}>50</MenuItem>
                </Select>
                <Button onClick={prevPage} sx={{background: bgColor('dark'), color: bgColor('light')}} disabled={page === 0 ? true : false}>Prev</Button>
                <Button onClick={nextPage} sx={{background: bgColor('dark'), color: bgColor('light')}} disabled={data?.count >= ((page + 1) * pageSize) + 1 ? false : true}>Next</Button>
            </Box>
            {data?.trips?.map(({ TID, NumberOfPlaces, DepartureCity, CityToArrive, DepartureDate, ArrivalDate, Price, Status, DFirstName, DLastName, DEmail, DAvatar, DCIN, DNationality, DSexe, DAge, DPhoneNumber, Brand, Model, Type, YearOfRegistration, Capacity, Passengers }, index) => (
                <Box key={index} className='gr brad_10 mb_20' gridTemplateRows='auto 1fr' height='500px' sx={{background: bgColor('dark'), borderBottom: `1px solid ${theme.palette.mode === 'dark' ? '#fdfdfd20' : '#45454538'}`}}>
                    <Box className='fl jcsb' p='15px 35px' sx={{borderBottom: `1px solid ${theme.palette.mode === 'dark' ? '#fdfdfd20' : '#45454538'}`}}>
                        <Box>{DepartureCity} To {CityToArrive}</Box>
                        <Box>{format(DepartureDate, 'dd MMM yyyy')}</Box>
                        <Box className='ttc'>{IntervalTime(new Date(DepartureDate), new Date(ArrivalDate))}</Box>
                        <Box>${Price}</Box>
                        <Box>{StatusText(Status)}</Box>
                    </Box>
                    <Box className='gr gap_25' gridTemplateColumns='25% 1px 1fr'>
                        <Box className='fl fldc jcse' pl='25px'>
                            <Box className='fl fldc aic gap_5'>
                                <Box className='obfit_cover brad_50f mb_10' width='100px' height='100px' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${DAvatar}`} alt=''/>
                                <Box className='ttc' fontSize='15px'>{DFirstName} {DLastName}</Box>
                                <Box className='ttc'>{DCIN}</Box>
                                <Box>{DAge} ans</Box>
                            </Box>
                            <Box className='fl fldc gap_20 pl_10'>
                                <Box className='fl aic gap_7'>
                                    <EmailOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    {DEmail}
                                </Box>
                                <Box className='fl aic gap_7'>
                                    <PhoneOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    {DPhoneNumber}
                                </Box>
                                <Box className='fl aic gap_7'>
                                    <LanguageOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    {DNationality}
                                </Box>
                                <Box className='fl aic gap_7'>
                                    {DSexe.toLowerCase() === 'Homme' ? <MaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    : <FemaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>}
                                    {DSexe}
                                </Box>
                            </Box>
                        </Box>
                        <Box width='1px' height='100%' sx={{background: theme.palette.mode === 'dark' ? '#fdfdfd20' : '#45454538'}}></Box>
                        <Box className='fl fldc gap_20 pt_20 pl_5' pr='35px'>
                            <Box className='fl fldc gap_10' height='55%'>
                                <Box>Passengers</Box>
                                <Box className='gr ovh' height='calc(100% - 10px)' sx={{overflowY: 'auto'}}>
                                    <table>
                                        <tr className='fl'>
                                            <td className='fl aic' width='30%'>Profil</td>
                                            <td className='fl aic' width='10%'>Age</td>
                                            <td className='fl aic' width='25%'>Phone</td>
                                            <td className='fl aic' width='19%'>Nationality</td>
                                            <td className='fl aic' width='18%'>Gendre</td>
                                        </tr>
                                        {/* {console.log(Passengers)} */}
                                        {Passengers?.map(({ PID, FirstName, LastName, Avatar, Nationality, Sexe, Age, PhoneNumber }) => (
                                            <tr className='fl'>
                                                <td className='fl aic' width='30%'>
                                                    <Box className='obfit_cover brad_50f mr_10' width='25px' height='25px' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${Avatar}`} alt=''/>
                                                    {FirstName} {LastName}
                                                </td>
                                                <td className='fl aic' width='10%'>{Age}</td>
                                                <td className='fl aic' width='25%'>{PhoneNumber}</td>
                                                <td className='fl aic' width='19%'>{Nationality}</td>
                                                <td className='fl aic' width='18%'>{Sexe}</td>
                                            </tr>
                                        ))}
                                        {PlacesNotAllowedYet(NumberOfPlaces)}
                                    </table>
                                </Box>
                            </Box>
                            <Box className='fl fldc gap_10' height='25%'>
                                <Box>Vehicle</Box>
                                <table>
                                    <tr>
                                        <td>Brand</td>
                                        <td>Model</td>
                                        <td>Type</td>
                                        <td>Year</td>
                                        <td>Capacity</td>
                                    </tr>
                                    <tr>
                                        <td>{Brand}</td>
                                        <td>{Model}</td>
                                        <td>{Type}</td>
                                        <td>{YearOfRegistration}</td>
                                        <td>{Capacity}</td>
                                    </tr>
                                </table>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            ))}
            {isLoading && (
                <Box className='fl jcc aic' height='calc(90vh - 98px)'>
                    <CircularProgress
                        width='30px'
                        height='30px'
                        sx={{
                            color: bgColor('light')
                        }}
                />
                </Box>
            )}
        </Box>
    )
}

export default Trips