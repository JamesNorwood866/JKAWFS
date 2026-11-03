import React from "react"
import Club from "../Club.jsx"
import { clubList } from "../../data/clubs.js"

export default function JoinUs() {


    const clubSections = (

        <div className="clubList">
            {clubList.map((club, index) => (
                <Club key={index} clubInfo={club}/>
            ))}
        </div>
    )


    return (
        <section className="joinUs">
            <div className="content">
                <h2>Our Clubs</h2>

                {clubSections}

                <h3>Join Us Today</h3>
                <p>We train in the Barrhead foundry, everyone is welcome just come along.</p>
                <p>If you have any questions then email email@gmail.com. Kids must be accompanied by a grown up
                </p>

                <div className="line">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2242.5048030007024!2d-4.389237600000031!3d55.8018362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4888484d55ef8119%3A0x5b6b156a15aa620a!2sBarrhead%20Foundry!5e0!3m2!1sen!2suk!4v1785153820926!5m2!1sen!2suk"
                        width="100%"
                        height="100%"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                    />

                    <div className="textBox">
                        <h2>Location</h2>
                        <p>Barrhead Foundrey</p>
                        <p>Main St, Barrhead, Glasgow G78 1SW</p>
                        <h2>Times</h2>
                        <p>Tuesday 19:00 - 21:00</p>
                        <p> Saturday 9:00 - 11:00</p>
                    </div>
                </div>

                <h3>FAQ</h3>
                <p>Joining any new club can be nervewracking so here's a quick list of freqently asked questions!</p>
                <ul className="faq">
                    <li className="question">What should I wear?</li>
                    <li className="answer">Shorts, Joggies & comfortable stuff</li>
                    <br />
                    <li className="question">Who can join?</li>
                    <li className="answer">we want you</li>
                    <br />
                    <li className="question">When?</li>
                    <li className="answer">now</li>
                    <br />
                    <li className="question">Question?</li>
                    <li className="answer">Answer</li>
                </ul>

            </div>
        </section>
    )
}