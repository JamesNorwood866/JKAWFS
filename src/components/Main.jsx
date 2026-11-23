import Navigation from "./Navigation.jsx"
import React from 'react'

import Home from "../components/pages/Home.jsx"
import Karate from "./pages/Karate.jsx"
import JoinUs from "../components/pages/JoinUs.jsx"
import Gallery from "./pages/Gallery.jsx"
import Calendar from "../components/pages/Calendar.jsx"

export default function Main() {

    const [page, setPage] = React.useState("Home"); //Use this to determine what page to show
    const pages = ["Home", "Karate", "Calendar", "Gallery", "Join Us",]

    function changePage(newPage) {
        setPage(newPage)

        //reset scroll height
        if (window.scrollY >= window.outerHeight*0.15) {
            window.scrollTo(0, window.outerHeight*0.15);
        }

    }

    return (
        <>
            <section className="main">
                <Navigation changePage={changePage} pages={pages} currentPage={page}/>
                {page === "Home" && <Home />}
                {page === "Karate" && <Karate />}
                {page === "Calendar" && <Calendar />}
                {page === "Gallery" && <Gallery />}
                {page === "Join Us" && <JoinUs />}
            </section>
        </>
    )
}