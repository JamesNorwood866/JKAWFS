
export default function Instructor(props) {

    return (
        <>
            <div className="bg-slate-100 rounded md:w-1/2">

                <div className="w-full mx-auto font-bold p-4 border-b-3 border-karate">
                    <p className='text-2xl'>Sensei {props.instructorInfo.name} - {props.instructorInfo.grade}</p>
                </div>
                <div className="w-full p-4 rounded-xs rounded border-0 flex flex-col md:flex-row gap-6  mb-4">
                    <div className="md:w-3/5 bg-slate-000 rounded-xs">

                        <div className="">
                            <p>{props.instructorInfo.description}</p>
                        </div>
                    </div>
                    <div className="w-full md:w-2/5 p-0 rounded border-2">
                        <img
                            className="bg-black w-full"
                            alt={props.instructorInfo.name}
                            src={new URL(`../assets/instructorPhotos/${props.instructorInfo.photo}`, import.meta.url).href}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}