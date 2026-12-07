import gsap from 'gsap'
import { navLinks } from '../constants'
import { useGSAP } from '@gsap/react'
import { useState } from 'react'

const NavBar = () => {

    const [isOpen, setIsopen] = useState(false)

    const toggleMenu = () => setIsopen(prev => !prev)

    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top'
            }
        });

        navTween.fromTo('nav', 
            { backgroundColor: 'transparent' },
            {
                background: '#000',
                // backgroundFilter: 'blur(100px)',
                duration: 1,
                ease: 'power1.inOut'
            })
    })

    return (
        <>
            <nav className='bg-transparent' style={{ backdropFilter: 'blur(100px)' }}>
                <div>
                    <a href="#home" className='flex items-center gap-2'>
                        <img src="/images/logo.png" alt="logo" />
                        <p>Velvet Pour</p>
                    </a>

                    <ul>
                        {navLinks.map((nav) => (
                            <li key={nav.id}>
                                <a href={`#${nav.id}`}>{nav.title}</a>
                            </li>
                        ))}
                    </ul>
                        <button onClick={toggleMenu} className='menu-btn'>
                            Menu {isOpen ? 'Close' : 'Open'}
                        </button>
                </div>
                    <ul className='flex flex-col justify-end items-end mr-5'>
                        {isOpen && (
                            <li className='flex flex-col w-40 ml-12 z-50 p-10 gap-y-5 rounded-2xl bg-white text-black'>
                                <a href="#contact">Contact</a>
                                <a href="#about">About Us</a>
                                <a href="#work">The Art</a>
                            </li>
                        )}
                    </ul>
            </nav>
        </>
    )
}

export default NavBar