import Navigation from "./Navigation.jsx"
import React from 'react'

import Home from "../components/pages/Home.jsx"
import OurClub from "./pages/OurClub.jsx"
import JoinUs from "../components/pages/JoinUs.jsx"
import Karate from "../components/pages/Karate.jsx"
import Calendar from "../components/pages/Calendar.jsx"

export default function Main() {

    const [page, setPage] = React.useState("Home"); //Use this to determine what page to show
    const pages = ["Instructors", "Calendar", "Home", "Join Us", "Karate"]

    function changePage(newPage) {
        setPage(newPage)
    }

    return (
        <>
            <section className="main">
                <Navigation changePage={changePage} pages={pages} currentPage={page}/>
                {page === "Home" && <Home />}
                {page === "Our Club" && <OurClub />}
                {page === "Calendar" && <Calendar />}
                {page === "Join Us" && <JoinUs />}
                {page === "Karate" && <Karate />}
            </section>
        </>
    )
}