import React, { useState } from 'react'
import { Box, Button, MenuItem, Select, Typography, useTheme } from '@mui/material'
import Header from 'components/Header'
import { CalendarMonthOutlined, CameraAltOutlined, DateRangeOutlined, EmailOutlined, FemaleOutlined, FileUploadOutlined, MaleOutlined, NatOutlined, PhoneOutlined } from '@mui/icons-material'
import { useGetAdminQuery, useSetUpAdminMutation, useSetUpAdminProfilMutation } from 'state/api'
import { format } from 'date-fns'

const Profile = ({token}) => {
    const theme = useTheme()
    const { data: my, isLoading: inLoading, refetch } = useGetAdminQuery({token})
    const [ setUpAdminProfil ] = useSetUpAdminProfilMutation()
    const [ setUpAdmin ] = useSetUpAdminMutation()
    const [confirmedData , setConfirmedData] = useState({})
    const [file , setFile] = useState(null)
    const [admin , setAdmin] = useState({FirstName: '', LastName: '', Email: '', PhoneNumber: '', CIN: '', BirthOfDate: '', Nationality: '', Sexe: ''})
    const [confirme, setConfirme] = useState(false)
    const bgColor = (mode, boolean=false) => {
        return theme.palette.mode === mode
            ? (boolean ? theme.palette.primary.main : theme.palette.primary.secMain)
            : theme.palette.secondary.main;
    }
    const InputColor = theme.palette.mode === 'dark' ? '#4a4a4c' : theme.palette.primary[100];
    const LabelStyles = { color: bgColor('light', true) }
    const InputStyles = {
        borderRadius: '5px',
        border: `1px solid ${InputColor}`,
        color: bgColor('light', true),
        paddingInline: '15px'
    }
    const BoxInputsStyles = {
        width: '100%',
        display: 'grid',
        gridTemplateRows: 'auto 1fr',
        gap:'5px'
    }
    const buttonStyle = {
        width: '168px',
        height: '48px',
        color: bgColor('light', true),
        border: `1px solid ${InputColor}`
    }
    const IconUpload = {
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: '22px',
        height: '22px',
        color: bgColor('light', true),
        zIndex: 1,
    }
    const handleConfirm = async () => {
        let cpt = 0;
        if(admin.FirstName !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, FirstName: admin.FirstName}))
            cpt++
        }
        if(admin.LastName !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, LastName: admin.LastName}))
            cpt++
        }
        if(admin.Email !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, Email: admin.Email}))
            cpt++
        }
        if(admin.PhoneNumber !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, PhoneNumber: admin.PhoneNumber}))
            cpt++
        }
        if(admin.CIN !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, CIN: admin.CIN}))
            cpt++
        }
        if(admin.Nationality !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, Nationality: admin.Nationality}))
            cpt++
        }
        if(admin.Sexe !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, Sexe: admin.Sexe}))
            cpt++
        }
        if(admin.BirthOfDate !== '') {
            setConfirmedData((prevConfirmedData) => ({...prevConfirmedData, BirthOfDate: admin.BirthOfDate}))
            cpt++
        }
        if(cpt > 0) setConfirme(true)
    }
    const handleSubmit = async () => {
    if(confirme) {
        const response = await setUpAdmin({data: confirmedData, token})
            refetch();
            if(response) setConfirme(false)
        }
    }
    const handleUpdateProfil = async () => {
        const formData = new FormData()
        formData.append('profil', file)
        try {
            await setUpAdminProfil({ file: formData, oldFile: my?.Avatar, token });
            setFile(null)
            refetch()
        } catch (error) {
            console.error('Error uploading file: ', error);
        }
    }
    return (
        <Box flexGrow={1} p='0 48px'>
            <Header title='Profile' token={token} />
            <Box mt='20px' height='calc(97vh - 98px)' display='grid' gridTemplateColumns='32%1fr' gap='15px'>
                <Box p='20px 35px 20px 35px' display='grid' gridTemplateRows='40% 68px 1fr' sx={{borderRadius: '10px', background: bgColor('dark')}}>
                    {!inLoading && 
                        <>
                            <Box display='flex' flexDirection='column' alignItems='center'>
                                <Box sx={{position: 'relative'}}>
                                    <Box component='img' src={`${process.env.REACT_APP_BASE_URL}avatar/${my?.Avatar}`} width='158px' height='158px' mb='12px' sx={{borderRadius: '50%', objectFit: 'cover'}} />
                                    <Box sx={{
                                        position: 'absolute',
                                        bottom: 'calc(50% - 40px)',
                                        right: 'calc(50% - 60px)',
                                        width: '38px',
                                        height: '38px',
                                        overflow: 'hidden',
                                        background: bgColor('dark'),
                                        borderRadius: '50%',
                                        transform: 'translate(50%, 50%)',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        padding: '4px',
                                    }}>
                                        {!file ? (
                                            <>
                                                <input 
                                                    type="file"
                                                    name=""
                                                    id=""
                                                    // accept=''
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        opacity: '0',
                                                        zIndex: 2,
                                                    }}
                                                    onChange={(e => setFile(e.target.files[0]))}
                                                />
                                                <CameraAltOutlined className='stk_w' sx={{...IconUpload, stroke: bgColor('dark')}}/>
                                            </>
                                        ) : (
                                            <button type='button' onClick={handleUpdateProfil}>
                                                <FileUploadOutlined className='stk_w' sx={{...IconUpload, stroke: bgColor('dark')}}/>
                                            </button>
                                        )}
                                    </Box>
                                </Box>
                                <Typography variant='h5' mb='5px'>{my?.LastName} {my?.FirstName}</Typography>
                                <Typography variant='h6' fontSize='13px'>{my?.CIN}</Typography>
                            </Box>
                            <Box display='flex' alignItems='center'>
                                <Box width='100%' height='1px' sx={{background: theme.palette.mode === 'dark' ? '#fdfdfd40' : theme.palette.primary.main}} ></Box>
                            </Box>
                            <Box display='grid' gridTemplateRows='repeat(auto-fit, 48px)'>
                                <Box display='flex' gap='10px'>
                                    <EmailOutlined className='stk_w' sx={{stroke: bgColor('dark')}} />
                                    {my?.Email}
                                </Box>
                                <Box display='flex' gap='10px'>
                                    <PhoneOutlined className='stk_w' sx={{stroke: bgColor('dark')}} />
                                    {my?.PhoneNumber}
                                </Box>
                                <Box display='flex' gap='10px'>
                                    <DateRangeOutlined className='stk_w' sx={{stroke: bgColor('dark')}} />
                                    {my?.BirthOfDate && format(new Date(my?.BirthOfDate), 'dd MMMM yyyy')}
                                </Box>
                                <Box display='flex' gap='10px'>
                                    {my?.Sexe === 'Homme' ? <MaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}} /> : <FemaleOutlined className='stk_w' sx={{stroke: bgColor('dark')}} />}
                                    {my?.Sexe}
                                </Box>
                                <Box display='flex' gap='10px'>
                                    <NatOutlined className='stk_w' sx={{stroke: bgColor('dark')}} />
                                    {my?.Nationality}
                                </Box>
                            </Box>
                        </>
                    }
                </Box>
                <Box p='0px 35px 15px 35px' display='grid' gridTemplateRows='18% 67% 15%' sx={{borderRadius: '10px', background: bgColor('dark')}}>
                    <Typography variant='h4' display='flex' justifyContent='center' alignItems='center'>SETTINGS</Typography>
                    <Box width='100%' height='100%' display='grid' gridTemplateColumns='repeat(2, calc(50% - 10px))' gridTemplateRows='repeat(4, calc(25% - 10px))' gap='10px 20px'>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>First name</label>
                            <input type="text" style={InputStyles} placeholder='First Name' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, FirstName: e.target.value}))}} />
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>Last name</label>
                            <input type="text" style={InputStyles} placeholder='Last Name' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, LastName: e.target.value}))}} />
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>Email</label>
                            <input type="email" style={InputStyles} placeholder='Email' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, Email: e.target.value}))}} />
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>Phone number</label>
                            <input type="phone" style={InputStyles} placeholder='Phone Number' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, PhoneNumber: e.target.value}))}} />
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>CIN</label>
                            <input type="text" style={InputStyles} placeholder='CIN' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, CIN: e.target.value}))}} />
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>Nationality</label>
                            <input type="text" style={InputStyles} placeholder='Nationality' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, Nationality: e.target.value}))}} />
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>Birth of date</label>
                            <Box position='relative'>
                                <input type="date" style={{...InputStyles, width: '100%', height: '100%'}} placeholder='Birth of date' onChange={(e) => {setConfirme(false); setAdmin((prevAdmin) => ({...prevAdmin, BirthOfDate: e.target.value}))}} />
                                <CalendarMonthOutlined className='stk_w'
                                    sx={{
                                        stroke: bgColor('dark'),
                                        position: 'absolute',
                                        right: '15px',
                                        bottom: '50%',
                                        transform: 'translateY(50%)'
                                    }}
                                />
                            </Box>
                        </Box>
                        <Box sx={BoxInputsStyles}>
                            <label style={LabelStyles}>Gendre</label>
                            <Select
                                onChange={(e) => setAdmin((prevAdmin) => ({...prevAdmin, Sexe: e.target.value}))}
                                sx={{ // dark mode
                                    '& .css-v3zyv7-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select': {
                                        border: `1px solid #aeadad14`
                                    }, // light mode
                                    '& .css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select': {
                                        border: `1px solid ${theme.palette.primary[100]}`
                                    },
                                    '& .css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input': {
                                        padding: 0,
                                        height: '100%',
                                        boxSizing: 'border-box',
                                        display: 'flex',
                                        alignItems: 'center',
                                        pl: '20px',
                                    }
                                }}
                            >
                                <MenuItem value='Homme' >Male</MenuItem>
                                <MenuItem value='Femme' >Female</MenuItem>
                            </Select>
                        </Box>
                    </Box>
                    <Box display='flex' alignItems='center'>
                        {!confirme ? (<Button
                            sx={{...buttonStyle}}
                            onClick={handleConfirm}
                        >Confirme</Button>)
                        :
                        (<Button
                            sx={{...buttonStyle}}
                            onClick={handleSubmit}
                        >Update</Button>)}
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Profile;