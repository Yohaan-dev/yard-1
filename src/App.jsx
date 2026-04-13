import React from 'react'
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import CarsPage from './pages/CarsPage'
import LandsPage from './pages/LandsPage'
import PostPage from './pages/PostPage'
import NotFoundPage from './pages/NotFoundPage'
import ListinglandPage, { listingLoader } from './pages/ListinglandPage'
import ListingcarPage, { carsLoader } from './pages/ListingcarPage'


const App = () => {
  const addListing = async (formData) => {
    const res = await fetch('/api/listings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    return;
  };

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout/>}>
      <Route index element={<HomePage />} />
      <Route path='/cars' element={<CarsPage />} />
      <Route path='/lands' element={<LandsPage />} />
      <Route path='/listingland/:id' element={<ListinglandPage />} loader={listingLoader} />
      <Route path='/listingcar/:id' element={<ListingcarPage />} loader={carsLoader} />
      <Route path='/post' element={<PostPage addDataSubmit={addListing} />} />
      <Route path='*' element={<NotFoundPage />} />
    </Route>
  )
)
  return (
    <RouterProvider router={router} />
  )
}

export default App