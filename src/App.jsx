import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Main from './components/Main'
import Footer from './components/Footer'
import React from 'react'


import './styles/styles.css'


createRoot(document.getElementById('root')).render(
    <>
        <Header />
        <Main/>
        <Footer />
    </>
)