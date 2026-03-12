import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Footer1 from '../components/Footer1'

const MainLayout = () => {
    return (
        <>
            <Navbar/>
            <Outlet />
            <Footer />
            <Footer1 />
        </>
  )
}

export default MainLayout