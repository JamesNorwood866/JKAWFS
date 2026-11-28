import React from "react";
import Event from "../Event.jsx";
import { getUpcomingEvents } from "../../api/calendar";

export default function Calendar() {
    const [events, setEvents] = React.useState([]);

    React.useEffect(() => {
        getUpcomingEvents().then(data => {
            setEvents(data);
        });
    }, []);

    // Both date (all-day) and dateTime start with "YYYY-MM-DD"
    const eventsList = events.map(event => {
        const start = event.start.date || event.start.dateTime;
        return {
            year: start.substring(0, 4),
            month: start.substring(5, 7),
            element: <Event key={event.id} eventInfo={event} />,
        };
    });

    const today = new Date();
    const dateBoxes = Array.from({ length: 12 }, (_, i) => {
        // Day 1 avoids month overflow (e.g. Jan 31 + 1 month -> Mar 3)
        const d = new Date(today.getFullYear(), today.getMonth() + i, 1);

        const monthEvents = eventsList.filter(
            event =>
                event.month === String(d.getMonth() + 1).padStart(2, "0") &&
                event.year === String(d.getFullYear())
        );

        return (
            <div key={i} className="bg-slate-200 my-4 px-2 md:px-8 py-4 rounded">
                <h2 className="font-bold underline text-xl">
                    {d.toLocaleString("default", { month: "long" })} - {d.getFullYear()}
                </h2>
                <div className="month">
                    {monthEvents.length > 0
                        ? monthEvents.map((event, index) => (
                            <React.Fragment key={index}>{event.element} </React.Fragment>
                        ))
                        : <p className="text-karate">No events this month</p>}
                </div>
            </div>
        );
    });

    return <section className="mx-2 md:calendar">{dateBoxes}</section>;
}