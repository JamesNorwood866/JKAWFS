import { instructorList } from "../../data/instructor.js"
import Instructor from "../Instructor.jsx"

export default function Home() {

    const instructorSection = (
        instructorList.map((instructor, index) => (
            <Instructor key={index} instructorInfo={instructor} />
        ))

    )

    return (
        <section className="p-2 mt-2">

            <div className="mt-8 mb-8 max-w-4xl flex flex-col justify-center mx-auto pb-1 border-b-4 border-karate">
                <p className="text-center">
                    At the Japanese Karate Association World Federation Scotland we practice karate as taught by the Japan Karate Association (JKA) – the Keeper of Karate's Highest Tradition.
                </p>
                <br />
                <p className="text-center p-15 pt-2 pb-14 border-b-2">
                    At the heart of Shotokan Karate is the goal of self improvement through earnest training. Students are not judged by their performance in relation to their peers, but by their own progress. Students are encouraged to be the best they can be. Find out more about the benefits of karate and what to expect as a beginner.
                </p>
            </div>


            <div className="p-8 b-karate max-w-6xl flex flex-col md:flex-row items-center gap-6 mx-auto my-10">
                <img alt="comp" className=" border md:w-2/5 w-full" src="../src/assets/Karate4.jpg" />
                <div className="flex-1 bg-slate-100 self-stretch p-6 rounded-xs " >
                    {/* <div className="m-4"> */}
                    <h3 className="text-xl font-medium">Karate in Scotland</h3>
                    <br />
                    <p>
                        Here at the JKA WF Scotland we have hundreds of students off all ages and grades training in clubs all accross the country.
                    </p>
                    <br />
                    <p>
                        Our chief instructors host courses all year round across the country that are open to all JKA members.
                    </p>
                    <br />
                    <p>
                        We also host an anual Scottish Championships open for all members to compete.
                    </p>
                    <br />

                    <p>
                        Check out our calendar for all of our upcoming events!
                    </p>
                    {/* </div> */}
                </div>
            </div>

            <div className="my-16 max-w-6xl flex flex-col justify-center mx-auto p-4 rounded-xs">
                <h1 className="p-4 text-4xl">News</h1>
                <div className=" m-4 ">

                    <div className="mt-8 p-4 max-w-4xl justify-center mx-auto">
                        <p>No News Yet</p>
                    </div>
                </div>
            </div>

            <div className="my-16 max-w-6xl flex flex-col justify-center mx-auto p-4 rounded-xs">
                <h1 className="p-4 text-4xl">Our Instructors</h1>
                <div className=" m-4 ">

                    <div className="mt-8 p-4 max-w-4xl justify-center mx-auto">
                        {instructorSection}
                    </div>
                </div>
            </div>




            {/* <div className="welcome">
                <h3>WELCOME TO SCOTLAND'S NO.1 KARATE ASSOCIATION!</h3>
            </div> */}

        </section>
    )
}