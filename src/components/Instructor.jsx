
export default function Instructor(props) {

    return (
        <>
            <div className="bg-slate-100 rounded">

                <div className="w-1/2 mx-auto font-bold p-4 border-b-3 border-karate">
                    <p className='text-2xl'>Sensei {props.instructorInfo.name} - {props.instructorInfo.grade}</p>
                </div>
                <div className="w-6/7 p-4 rounded-xs rounded border-0 flex flex-col md:flex-row gap-6 mx-auto mb-4">
                    <div className="w-2/3 bg-slate-000 rounded-xs">

                        <div className="p-4">
                            <p>{props.instructorInfo.description}</p>
                        </div>
                    </div>
                    <div className="w-full md:w-1/3 p-0 rounded border-2">
                        <img className='bg-black w-full' src={`../src/assets/instructorPhotos/${props.instructorInfo.photo}`} />
                    </div>
                </div>
            </div>
        </>
    )
}