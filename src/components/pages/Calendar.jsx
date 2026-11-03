// import events from "../../assets/dates.js"
import React from "react";
import { getUpcomingEvents } from "../../api/calendar";

export default function Calendar() {

    const [events, setEvents] = React.useState([]);

    console.log(events)

    React.useEffect(() => {

        getUpcomingEvents()
            .then(data => {
                setEvents(data);
            });

    }, []);

    const eventsList = events.map(event => (
        [event.start.date || event.start.dateTime.substring(2, 4), event.start.date || event.start.dateTime.substring(5, 7),
        <div className="eventRow">

            <div className="date">
                <p>
                    {event.start.date || (new Date(event.start.dateTime.substring(0, 10))).toLocaleString('en-us', {  weekday: 'short' })} {event.start.date || event.start.dateTime.substring(8, 10)}
                </p>

            </div>
            <div key={event.id} className="eventBox">
                
                <h3>
                    {event.summary}
                </h3>
                <h4>
                    {event.start.date || event.start.dateTime.substring(11, 16)} - {event.start.date || event.end.dateTime.substring(11, 16)}
                </h4>
                
                <p>
                    {event.description}
                <br/>

                </p>
                <p>

                    {event.location && <a className="mapLink" target="_blank" rel="noopener noreferrer" href={"https://www.google.com/maps/search/?api=1&query=" + event.location.replace(", ", "&").replace(" ", "+")}>{event.location}</a>}
<br/>
                
                <a className="link" target="_blank" rel="noopener noreferrer" href={event.htmlLink}>Open Google Calendar</a>
                </p>

            </div>
        </div>
        ]
    ))

    const date = new Date();
    const dateBoxes = Array.from({ length: 12 }, (_, i) => {
        const d = new Date(date);
        d.setMonth(d.getMonth() + i);

        return (
            <>
                <h2 key={i} style={{textDecoration:"underline"}}>
                    {d.toLocaleString("default", { month: "long" })} - {d.toLocaleString("default", { year: "numeric" })}
                </h2>
                <div className="month">
                    {console.log(d.getYear())}
                    {eventsList.filter(event => event[1] === String(d.getMonth() + 1).padStart(2, "0") && event[0] === String(d.getYear()).substring(1, 3)).map((event, index) => (
                        <>{event[2]} </>
                    ))}
                </div>
            </>

        );
    });

    return (
        <section className="calendar">
            {dateBoxes}
        </section>
    )
}