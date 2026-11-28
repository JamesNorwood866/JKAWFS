import React from "react"
import Club from "../Club.jsx"
import { clubList } from "../../data/clubs.js"

export default function JoinUs() {


    const clubSections = (

        <div className="mt-4 py-4 flex flex-col gap-2 w-full items-center bg-white rounded">
            {clubList.map((club, index) => (
                <Club key={index} clubInfo={club} />
            ))}
        </div>
    )


    return (
        <section className="p-2 joinUs">
            <div className="mt-4 md:max-w-4xl flex flex-col md:justify-center md:mx-auto">
                <h1 className="md:p-4 text-4xl">About Our Clubs</h1>
                <p className="md:px-4">Our classes are open to all ages and skills levels.</p>
                <p className="md:px-4">Whether you've never trained before or are coming back after a break you're more than welcome at any of our clubs.</p>
                <p className="md:px-4">Please feel free to get in touch with any of our instructors with any enquiries.</p>
                <br />
                <p className="md:px-4">We have branches all across Scotland, find your nearest club below!</p>
                {clubSections}
            </div>
        </section>
    )
}