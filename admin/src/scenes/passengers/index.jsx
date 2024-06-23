import React, { useState } from 'react'
import { Box, Typography, useTheme, CircularProgress, Button, Select, MenuItem } from '@mui/material'
import Header from 'components/Header'
import FlexBetween from 'components/FlexBetween'
import { EmailOutlined, FemaleOutlined, LanguageOutlined, MaleOutlined, NumbersOutlined, PermIdentityOutlined, PhoneOutlined } from '@mui/icons-material'
import { useGetPassengersQuery } from 'state/api'

const Passengers = ({ token }) => {
    const theme = useTheme()
    const [page, setPage] = useState(0)
    const [pageSize, setPageSize] = useState(10)
    const { data, isLoading } = useGetPassengersQuery({ page, pageSize, token })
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
    return (
        <Box flexGrow={1} p='0 48px'>
            <Header title='Passengers' token={token}/>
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
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={25}>25</MenuItem>
                    <MenuItem value={50}>50</MenuItem>
                </Select>
                <Button onClick={prevPage} sx={{background: bgColor('dark'), color: bgColor('light')}} disabled={page === 0 ? true : false}>Prev</Button>
                <Button onClick={nextPage} sx={{background: bgColor('dark'), color: bgColor('light')}} disabled={data?.count >= ((page + 1) * pageSize) + 1 ? false : true}>Next</Button>
            </Box>
            <Box
                className='mb_10 gr gap_15'
                gridTemplateRows='repeat(auto-fit, minmax(auto, auto))'
            >
                {data?.passengers?.map(({ Avatar, age, CIN, Email, FirstName, LastName, Nationality, PhoneNumber, Sexe, nbBookings }, index) => (
                    <Box className='gr gap_20 p15_20 brad_10' key={index} height='138px' gridTemplateColumns='8% 25% 1fr 1fr 1fr 1fr' sx={{ background: bgColor('dark') }}>
                        <Box>
                            <Box className='brad_10 obfit_cover obpos_center' width='78px' height='78px' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${Avatar}`} alt={`${LastName} ${FirstName}`}/>
                        </Box>
                        <FlexBetween className='fldc ais'>
                            <Typography className='fw_bold' variant='h5'>
                                {FirstName} {LastName}
                            </Typography>
                            <Box className='fl aic gap_7'>
                                <EmailOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                {Email}
                            </Box>
                            <Box className='fl aic gap_7'>
                                <PermIdentityOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                {CIN}
                            </Box>
                            <Box className='fl aic gap_7'>
                                <NumbersOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                                {nbBookings} booking
                            </Box>
                        </FlexBetween>
                        <Box className='fl jcs aic'>
                            {age} ans
                        </Box>
                        <Box className='fl jcs aic gap_7'>
                            {Sexe === 'Homme' ? <MaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/> : <FemaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>}
                            {Sexe}
                        </Box>
                        <Box className='fl jcs aic gap_7'>
                            <LanguageOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                            {Nationality}
                        </Box>
                        <Box className='fl jcs aic gap_7'>
                            <PhoneOutlined className='stk_w' sx={{stroke: bgColor('dark')}}/>
                            {PhoneNumber}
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
        </Box>
    )
}

export default Passengers
