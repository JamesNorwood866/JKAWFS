import { useEffect, useState } from 'react';

export default function Navigation(props) {

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const threshold = window.innerHeight * 0.125;
        const handleScroll = () => {
            setScrolled(window.scrollY > threshold);
        };

        window.addEventListener('scroll', handleScroll);

        // Check initial scroll position
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const highlighted = {
        // backgroundColor: '#BC002D',
        color: '#BC002D',
        // textDecorationLine: 'underline'
    }

    const navList = props.pages.map((page, i, arr) => (
        <li
            key={i}
            onClick={() => { props.changePage(page) }}
            style={{
                ...(props.currentPage === page && highlighted),
            }}
            className=' text-xl'
        >{page}
        </li>
    ))

    return (
        <>
            <section className="z-10 navigation">
                <ul>
                    <li className='navImage'>
                        <img alt="logo" className={scrolled ? 'visible pt-2' : 'cursor-auto'} src={"../src/assets/JKAWF_Scotland_Logo.jpg"} onClick={scrolled ? () => { props.changePage("Home") } : () => {}} />
                    </li>

                    {navList}

                    <li className='navImage'>
                        <a href="https://www.jka.or.jp/en/" target="_blank" rel="noopener noreferrer" 
                        >
                            <img
                                alt="Japan Karate Association logo"
                                className={scrolled ? 'visible pt-2' : 'cursor-auto'}
                                src={"../src/assets/jkaLogo.png"}
                            />
                        </a>
                    </li>
                </ul>
            </section>
        </>
    )
}