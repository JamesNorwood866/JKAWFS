import React from "react";
import { EnvelopeIcon, MapPinIcon, UserCircleIcon } from '@heroicons/react/24/outline'


export default function Event(props) {

    return (
        <div className="md:flex md:flex-row mx-auto md:px-6 pt-4">

            <div className="md:w-3/20">
                <p className="bg-karate text-xl text-bold text-center text-white rounded-t md:rounded p-2 border-2 border-black">
                    {props.eventInfo.start.date || (new Date(props.eventInfo.start.dateTime.substring(0, 10))).toLocaleString('en-us', { weekday: 'short' })} {props.eventInfo.start.date || props.eventInfo.start.dateTime.substring(8, 10)}
                </p>

            </div>
            <div key={props.eventInfo.id} className="md:mx-4 bg-white rounded-b md:rounded p-4 pt-2 border-l-2 border-r-2 border-b-2 md:border-2 md:w-17/20">

                <h3 className="font-bold text-xl">
                    {props.eventInfo.summary}
                </h3>
                <p className="text-l mt-0">
                    {props.eventInfo.start.date || props.eventInfo.start.dateTime.substring(11, 16)} - {props.eventInfo.start.date || props.eventInfo.end.dateTime.substring(11, 16)}
                </p>

                <p className="text-sm my-2">
                    {props.eventInfo.description}
                </p>
                        {/* <a className="flex items-center gap-2 text-sm text-blue-900" target="_blank" rel="noopener noreferrer" href={props.clubInfo.maps}><MapPinIcon className="size-5 " /> {props.clubInfo.address} </a> */}

                {props.eventInfo.location && <a className="block text-xs text-blue-500 hover:text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer" href={"https://www.google.com/maps/search/?api=1&query=" + props.eventInfo.location.replace(", ", "&").replace(" ", "+")}>{props.eventInfo.location}</a>}
                <a className="text-xs text-karate hover:text-red-900 hover:underline" target="_blank" rel="noopener noreferrer" href={props.eventInfo.htmlLink}>Open Google Calendar</a>

            </div>
        </div>
    )
}