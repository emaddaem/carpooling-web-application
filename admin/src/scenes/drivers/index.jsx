import React, { useState } from 'react';
import {
    Box,
    Button,
    CircularProgress,
    MenuItem,
    Select,
    Typography,
    useTheme,
    Collapse,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from '@mui/material';
import Header from 'components/Header';
import { useGetDriversQuery } from 'state/api';
import FlexBetween from 'components/FlexBetween';
import { ChevronRightOutlined, EmailOutlined, FemaleOutlined, LanguageOutlined, MaleOutlined, NumbersOutlined, PermIdentityOutlined, PhoneOutlined } from '@mui/icons-material';
import { format } from 'date-fns';

const Drivers = ({token}) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [vehiclesBarIsOpen, setVehiclesBarIsOpen] = useState(false);
    const [expandedIndex, setExpandedIndex] = useState(null); // Ajout du state pour gérer l'expansion
    const { data, isLoading } = useGetDriversQuery({ page, pageSize, token });
    const bgColor = (mode) => {
        return theme.palette.mode === mode
            ? theme.palette.primary.secMain
            : theme.palette.secondary.main;
    };
    const nextPage = () => {
        if(!isLoading && data?.count >= ((page + 1) * pageSize)) {
            setPage(page + 1);
        }
    };
    const prevPage = () => {
        if (page > 0) {
            setPage(page - 1);
        }
    };
    return (
        <Box flexGrow={1} p='0 48px'>
            <Header title='Drivers' token={token} />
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
                {data?.drivers?.map(({ DID, Avatar, Age, CIN, Email, FirstName, LastName, Nationality, PhoneNumber, Sexe, countVehicles, Vehicles }, index) => (
                    <Box className='fl fldc p15_20 brad_10' sx={{ background: bgColor('dark') }}>
                        <Box className='gr gap_20' key={index} height='auto' gridTemplateColumns='8% 25% 1fr 1fr 1fr 1fr'>
                            <Box>
                                <Box className='brad_10 obfit_cover obpos_center' width='78px' height='78px' component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${Avatar}`} alt={`${LastName} ${FirstName}`}/>
                            </Box>
                            <FlexBetween className='fldc ais gap_7'>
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
                                    {countVehicles} vehicle{countVehicles > 1 && 's'}
                                    <Button onClick={() => {
                                        setExpandedIndex(index === expandedIndex ? null : index)
                                    }}
                                    sx={{
                                        color: bgColor('light'),
                                        minWidth: '15px',
                                        p: '0px',
                                    }}
                                    >
                                        <ChevronRightOutlined className='stk_w' sx={{stroke: bgColor('dark'), transform: (expandedIndex === index) ? 'rotate(90deg)' : 'rotate(0deg)'}}/>
                                    </Button>
                                </Box>
                            </FlexBetween>
                            <Box className='fl jcs aic'>
                                {Age} ans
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
                        <Collapse in={index === expandedIndex} timeout="auto" unmountOnExit sx={{p: '20px 0 10px 0'}}>
                            <TableContainer>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell className='p5_20 brd_bl'>#</TableCell>
                                            <TableCell className='p5_20 brd_bl'>Brand</TableCell>
                                            <TableCell className='p5_20 brd_bl'>Model</TableCell>
                                            <TableCell className='p5_20 brd_bl'>Type</TableCell>
                                            <TableCell className='p5_20 brd_bl'>Color</TableCell>
                                            <TableCell className='p5_20 brd_bl'>YearOfRegistration</TableCell>
                                            <TableCell className='p5_20 brd_bl'>Capacity</TableCell>
                                            <TableCell className='p5_20 brd_bl'>numberPlate</TableCell>
                                            <TableCell className='p5_20 brd_bl'>CreatedAt</TableCell>
                                        </TableRow>
                                    </TableBody>
                                    {Vehicles?.map(({VID, Brand, Model, Type, Color, YearOfRegistration, Capacity, numberPlate, CreatedAt}, index) => (
                                        <TableBody>
                                            <TableRow>
                                                <TableCell className='p5_20 brd_bl'>{VID}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{Brand}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{Model}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{Type}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{Color}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{YearOfRegistration}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{Capacity}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{numberPlate}</TableCell>
                                                <TableCell className='p5_20 brd_bl'>{format(CreatedAt, 'yyyy-MM-dd')}</TableCell>
                                            </TableRow>
                                        </TableBody>
                                    ))}
                                </Table>
                            </TableContainer>
                        </Collapse>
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
    );
};

export default Drivers