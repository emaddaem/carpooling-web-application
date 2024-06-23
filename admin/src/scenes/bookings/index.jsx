import React, { useState } from 'react'
import { Box, Button, CircularProgress, MenuItem, Select, useTheme } from '@mui/material'
import Header from 'components/Header'
import { EmailOutlined, MaleOutlined, FemaleOutlined, LanguageOutlined, PhoneOutlined } from '@mui/icons-material'
import { useGetBookingsQuery } from 'state/api'
import { format, formatDistanceStrict, parseISO } from 'date-fns'

const Bookings = ({token}) => {
    const theme = useTheme()
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(5);
    const { data, isLoading } = useGetBookingsQuery({page, pageSize, token})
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
    const StatusColor = (status) => {
        switch (status) {
            case -2:
                return '#ed4080'
            case -1:
                return '#ed4040'
            case 0:
                return '#edb940'
            case 1:
                return '#40ed4e'
            default:
                break;
        }
    }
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
                break;
        }
    }
    const IntervalTime = (start, end) => {
        return formatDistanceStrict(start, end, { includeSeconds: true })
    }
    return (
        <Box flexGrow={1} p='0 48px'>
            <Header title='Bookings' token={token} />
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
            {data?.bookings?.map(({ CreatedAt, BookingStatus, DepartureCity, CityToArrive, DepartureDate, ArrivalDate, Price, TripStatus, Brand, Model, Type, YearOfRegistration, Capacity, PFirstName, PLastName, PAvatar, PEmail, PCIN, PSexe, PassengerAge, PNationality, PPhoneNumber, DFirstName, DLastName, DAvatar, DCIN, DSexe, DriverAge, DNationality, DPhoneNumber }, index) => (
                <Box key={index} className='gr gap_20 brad_10 pos_r mb_20 ovh' p='25px 35px' gridTemplateColumns='25% 1px 1fr' height='500px' sx={{background: bgColor('dark'), border: `1px solid ${theme.palette.mode === 'dark' ? '#fdfdfd20' : '#45454538'}`}}>
                    <Box className='fl jcsa aic h_25 pr_10 ttc pos_a pos_to_top pos_to_right'
                        sx={{
                            background: StatusColor(BookingStatus),
                            color: bgColor('dark'),
                            transform: 'skewX(35deg) translateX(10px)',
                            '&::before': {
                                'content': "''",
                                'position': 'absolute',
                                'left': '5px',
                                'width': '5px',
                                'height': '100%',
                                'background': bgColor('dark'),
                            },
                            '&::after': {
                                'content': "''",
                                'position': 'absolute',
                                'left': '50%',
                                'width': '5px',
                                'height': '100%',
                                'transform': 'translateX(50%)',
                                'background': bgColor('dark'),
                            }
                        }}
                    >
                        <Box className='fl jcc aic' p='0 40px' sx={{transform: 'skewX(-35deg)'}}>{parseISO(CreatedAt).getFullYear() === new Date().getFullYear() ? format(CreatedAt, 'dd MMM') : format(CreatedAt, 'dd MMM yyyy')}</Box>
                        <Box className='fl jcc aic ttc' p='0 40px' sx={{transform: 'skewX(-35deg)'}}>{StatusText(BookingStatus)}</Box>
                    </Box>
                    <Box className='gr' gridTemplateRows='62% 30%'>
                        <Box className='fl fldc aic pbl_10'>
                            <Box className='obfit_cover brad_50f mb_10' width='148px' height='148px' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${PAvatar}`} alt={`${PLastName} ${PFirstName}`}/>
                            <Box className='ttc' fontSize='18px'>{PFirstName} {PLastName}</Box>
                            <Box className='ttc' fontSize='15px'>{PCIN}</Box>
                            <Box fontSize='15px'>{PassengerAge} ans</Box>
                        </Box>
                        <Box className='fl fldc jcsa pl_10' gap='13px'>
                            <Box className='fl aic gap_7'>
                                <EmailOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                {PEmail}
                            </Box>
                            <Box className='fl aic gap_7'>
                                <PhoneOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                {PPhoneNumber}
                            </Box>
                            <Box className='fl aic gap_7'>
                                <LanguageOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                {PNationality}
                            </Box>
                            <Box className='fl aic gap_7'>
                                {PSexe.toLowerCase() === 'Homme' ? <MaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                : <FemaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>}
                                {PSexe}
                            </Box>
                        </Box>
                    </Box>
                    <Box height='100%' sx={{position: 'relative', background: theme.palette.mode === 'dark' ? '#fdfdfd20' : '#45454538'}}></Box>
                    <Box className='gr pl_20' gridTemplateRows='40% 60%'>
                        <Box className='gr gtr_2auto'>
                            <Box className='fl aic'>Driver</Box>
                            <Box className='gr brad_10 pbl_10' height='fit-content' gridTemplateColumns='auto 1fr 1fr 1fr 1fr' sx={{ background: bgColor('dark'), border: '1px solid #454545', paddingInline: '12px'}}>
                                <Box className='brad_10 obfit_cover obpos_center mr_20' width='78px' height='78px' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${DAvatar}`} alt={`${DLastName} ${DFirstName}`}/>
                                <Box className='fl fldc gap_7'>
                                    <Box>{DFirstName} {DLastName}</Box>
                                    <Box>{DCIN}</Box>
                                    <Box>{DriverAge} ans</Box>
                                </Box>
                                <Box className='fl jcc aic'>
                                    {DSexe.toLowerCase() === 'Homme' ? <MaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    : <FemaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>}
                                    {DSexe}
                                </Box>
                                <Box className='fl jcs aic gap_7'>
                                    <LanguageOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    {DNationality}
                                </Box>
                                <Box className='fl jcs aic gap_7'>
                                    <PhoneOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                    {DPhoneNumber}
                                </Box>
                            </Box>
                        </Box>
                        <Box className='gr gtr_2fr gap_20'>
                            <Box className='gr' gridTemplateRows='auto 1fr'>
                                <Box>Trip</Box>
                                <table className='mt_10'>
                                    <tr>
                                        <td>Departure To Arrive</td>
                                        <td>Departure Date</td>
                                        <td>Duration</td>
                                        <td>Price</td>
                                        <td>Status</td>
                                    </tr>
                                    <tr>
                                        <td>{DepartureCity} to {CityToArrive}</td>
                                        <td>{format(DepartureDate, 'dd MMM yyyy')}</td>
                                        <td>{IntervalTime(new Date(DepartureDate), new Date(ArrivalDate))}</td>
                                        <td>${Price}</td>
                                        <td>{StatusText(TripStatus)}</td>
                                    </tr>
                                </table>
                            </Box>
                            <Box className='gr' gridTemplateRows='auto 1fr'>
                                <Box>Vehicle</Box>
                                <table className='mt_10'>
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

export default Bookings