import JKAWFSLogo from '../assets/JKAWF_Scotland_Logo.jpg';

export default function Header() {
    return (
        <>
            <section className="z-10 header ">

                <div className="headerLogo">
                    <img alt="logo" src={JKAWFSLogo}/>
                </div>

            </section>
        </>
    )
}