import React from 'react'
import { EnvelopeIcon, MapPinIcon, UserCircleIcon } from '@heroicons/react/24/outline'

export default function Club(props) {

    const [shown, setshown] = React.useState(false); // Whether the details panel is open

    function showClubInfo() {
        setshown(!shown)
    }

    return (
        <>
            <div className="p-2  relative md:w-2/3">

                {/* Heading bar sits above the details so nothing can draw over it */}
                <div className="relative z-9 bg-white p-3 flex items-center justify-between border-2 border-black mb-2 rounded">
                    <h1 className="text-lg font-medium  border-karate">{props.clubInfo.name}</h1>
                    <a className="cursor-pointer text-karate text-sm" onClick={() => showClubInfo()}>
                        {shown ? "Hide Details" : "Show Details"}
                    </a>
                </div>

                {/* Clipped wrapper: animates max-height and opacity, no display:none */}
                <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        shown ? "max-h-[1000px] opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
                    }`}
                >
                    <div className="bg-slate-200 p-4 rounded">
                        <p className="mb-2">
                            <b>Sensei {props.clubInfo.sensei}</b>, {props.clubInfo.grade}
                        </p>

                        {props.clubInfo.times.split(",").map((time, i) => (
                            <p key={i}>{time.trim()}</p>
                        ))}
                        <br />
                        <a
                            className="flex items-center gap-2 text-sm text-blue-900"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={props.clubInfo.maps}
                        >
                            <MapPinIcon className="size-5" /> {props.clubInfo.address}
                        </a>
                        <a
                            className="flex items-center gap-2 text-sm text-blue-900"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={props.clubInfo.facebook}
                        >
                            <UserCircleIcon className="size-5" /> Facebook
                        </a>
                        <p className="flex items-center gap-2 text-sm text-blue-900">
                            <EnvelopeIcon className="size-5" />
                            {props.clubInfo.email}
                        </p>
                        <br />
                        <img
                            className="w-4/5 mx-auto rounded-xs"
                            src={`../src/assets/clubPhotos/${props.clubInfo.photo}`}
                            alt={`${props.clubInfo.name} club`}
                        />
                    </div>
                </div>

            </div>
        </>
    )
}