import { useEffect, useState } from 'react';
import JKAWFSLogo from '../assets/JKAWF_Scotland_Logo.jpg';
import JKALogo from '../assets/jkaLogo.png';

export default function Navigation(props) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const threshold = window.innerHeight * 0.125;
        const handleScroll = () => setScrolled(window.scrollY > threshold);

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const highlighted = { color: '#BC002D' };

    const handleSelect = (page) => {
        props.changePage(page);
        setMenuOpen(false);
    };

    const navList = props.pages.map((page, i) => (
        <li
            key={i}
            onClick={() => handleSelect(page)}
            style={{ ...(props.currentPage === page && highlighted) }}
            className="text-xl"
        >
            {page}
        </li>
    ));

    return (
        <section className="z-10 navigation">
            {/* Phone-only top bar (hidden on desktop by CSS) */}
            <div className="mobileBar">
                <img
                    alt="logo"
                    src={JKAWFSLogo}
                    onClick={() => handleSelect('Home')}
                />
                <button
                    type="button"
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                    className="flex flex-col justify-center gap-1.5 w-10 h-10 cursor-pointer"
                >
                    <span className={`block h-0.5 w-7 mx-auto bg-black transition-transform duration-200 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
                    <span className={`block h-0.5 w-7 mx-auto bg-black transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`block h-0.5 w-7 mx-auto bg-black transition-transform duration-200 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                </button>
            </div>

            <ul className={menuOpen ? 'open' : ''}>
                <li className="navImage">
                    <img
                        alt="logo"
                        className={scrolled ? 'visible pt-2' : 'cursor-auto'}
                        src={JKAWFSLogo}
                        onClick={scrolled ? () => props.changePage('Home') : () => {}}
                    />
                </li>

                {navList}

                <li className="navImage">
                    <a href="https://www.jka.or.jp/en/" target="_blank" rel="noopener noreferrer">
                        <img
                            alt="Japan Karate Association logo"
                            className={scrolled ? 'visible pt-2' : 'cursor-auto'}
                            src={JKALogo}
                        />
                    </a>
                </li>
            </ul>
        </section>
    );
}