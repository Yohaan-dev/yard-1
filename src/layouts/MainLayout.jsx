import React from 'react'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css' 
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
            <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                className="!mr-6 !ml-6 !bottom-6"     
            />
        </>
  )
}

export default MainLayout