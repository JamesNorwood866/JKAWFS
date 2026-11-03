import React from 'react'

export default function Club(props) {

    const [shown, setshown] = React.useState(false); //Use this to determine what page to show

    function showClubInfo() {
        setshown(!shown)
    }
    return (
        <>
            <div className="clubList">

                <div className="clubBox">
                    <div>
                        <h3 onClick={() => showClubInfo()}>{props.clubInfo.name}</h3>
                        <a>Show</a>
                    </div>
                    {shown &&
                        <div className="clubBox">
                            <p><a className="mapLink" target="_blank" rel="noopener noreferrer" href={props.clubInfo.maps}>{props.clubInfo.address}</a></p>
                            <p>Sensei {props.clubInfo.sensei}</p>
                            {props.clubInfo.times.split(",").map(time => (
                                <p>{time.trim()}</p>
                            ))}
                            <p>{props.clubInfo.email}</p>
                            <img src={`../src/assets/clubPhotos/${props.clubInfo.photo}`}/>
                        </div>
                    }
                </div>
            </div>
        </>
    )
}