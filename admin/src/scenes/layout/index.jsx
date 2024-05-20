import React, { useState } from 'react'
import { Box, useMediaQuery } from '@mui/material'
import Sidebar from 'components/Sidebar'
import { Outlet } from 'react-router-dom';

const Layout = ({token}) => {
    const isNonMobile = useMediaQuery('(min-width: 600px)');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    return (
        <Box display={isNonMobile ? 'flex' : 'block'} width='100%' height='100%'>
            <Sidebar
                isNonMobile={isNonMobile}
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                drawerWidth='240px'
                token={token}
            />
            <Outlet />
        </Box>
    )
}

export default Layout;