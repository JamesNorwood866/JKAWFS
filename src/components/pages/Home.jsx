import { instructorList } from "../../data/instructor.js"
import Instructor from "../Instructor.jsx"
import ImageGallery from "react-image-gallery"

import image1 from "../../assets/homeSlideShow/barrheadKarate.jpg"
import image2 from "../../assets/homeSlideShow/barrheadKarate.jpg"
// import image3 from "../../assets/homeSlideShow/Paisley2.jpg"
// import image3 from "../../assets/homeSlideShow/karate4.jpg"

export default function Home() {

    const instructorSection = (
        instructorList.map((instructor, index) => (
            <Instructor key={index} instructorInfo={instructor} />
        ))

    )

    const items = [
        { original: image1 }, { original: image2 }, { original: image2 }
    ]


    return (
        <section className="">

            <div className="w-full border-b-4">

                <ImageGallery
                    items={items}
                    // showThumbnails={false}
                    showFullscreenButton={false}
                    showPlayButton={true}
                    showNav={false}
                    autoPlay={true}
                    slideInterval={500}
                    slideDuration={8000}
                />
            </div>
            <div className="pt-8 bg-white flex flex-row gap-4">
                <div className="w-1/2 align-right">

                    <p className="text-4xl font-extrabold text-karate text-right underline">Japan Karate Association</p>
                    <p className="text-2xl font-bold text-right">World Federation</p>
                </div>
                <div className="w-1/2 py-auto">
                    <p className="text-7xl text-scotland font-extrabold">SCOTLAND</p>
                </div>
            </div>
            {/* <div className="p-8 bg-white ">
                <p className="text-4xl font-heavy text-black">World Federation Scotland</p>
            </div> */}
            <div className="mt-8 mb-8 max-w-6xl flex flex-col justify-center mx-auto pb-1 border-karate">
                <br />
                <p className="text-left text-xl p-15 pt-2 ">
                    At the heart of Shotokan Karate is the goal of self improvement through earnest training. Students are not judged by their performance in relation to their peers, but by their own progress. Students are encouraged to be the best they can be. Find out more about the benefits of karate and what to expect as a beginner.
                </p>
            </div>


            <div className=" b-karate w-full  md:flex-row items-center gap-6 mx-auto my-10">

                <div className="flex-1 bg-slate-100 self-stretch p-16 rounded-xs " >
                    {/* <div className="m-4"> */}
                    <div className="max-w-6xl mx-auto">
                        <h3 className="text-4xl font-semibold underline">Karate in Scotland</h3>
                        <div className="p-6 text-xl">
                            <h4 className="text-karate font-bold italic text-2xl">CLUBS</h4>
                            <p className="mt-2 mx-4">
                                Here at the JKA WF Scotland we have hundreds of students off all ages and grades training in clubs all accross the country. Find your nearest club here!
                            </p>
                            <br />
                            <h4 className="text-karate font-bold italic text-2xl">COURSES</h4>
                            <p className="mt-2 mx-4">Our chief instructors host courses all year round that are open to all JKA members. Once a year we also host an international summer training camp, taught by some of the respected instructors in the world.</p>
                            <p className="mt-2 mx-4">As a JKA member you are also entitled to train at any JKA international course worldwide!
                            </p>
                            <br />
                            <h4 className="text-karate font-bold italic text-2xl">COMPETITIONS</h4>
                            <p className="mt-2 mx-4">
                                The Scottish National Championships is held every April in Forfar. This is an amazing event open to all ages and grades to compete in kata, kumite and team events!
                            </p>
                            <br />
                            <br />

                            <p className="text-center font-semibold">
                                Check out our calendar for all of our upcoming events!
                            </p>

                        </div>

                    </div>
                </div>


            </div>
            <div className="my-16 max-w-6xl flex flex-col justify-center mx-auto rounded-xs">
                <h1 className="text-4xl font-semibold underline">Chief Instructors</h1>
                {/* <div className=" m-4 "> */}

                <div className="mt-8 p-4 w-full justify-center flex gap-4">
                    {instructorSection}
                </div>
                {/* </div> */}
            </div>

            {/* <div className="my-16 max-w-6xl flex flex-col justify-center mx-auto p-4 rounded-xs">

                <h1 className="text-4xl font-semibold underline">News</h1>
                <div className=" m-4 ">


                </div>
            </div> */}





            {/* <div className="welcome">
                <h3>WELCOME TO SCOTLAND'S NO.1 KARATE ASSOCIATION!</h3>
            </div> */}

        </section>
    )
}