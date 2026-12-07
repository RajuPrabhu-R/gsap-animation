import gsap from 'gsap'
import { navLinks } from '../constants'
import { useGSAP } from '@gsap/react'
import { useState } from 'react'

const NavBar = () => {

    const [ isOpen, setIsopen ] = useState(false)

    const toggleMenu = () => setIsopen(prev => !prev)

    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top'
            }
        });

        navTween.fromTo('nav', { backgroundColor: 'transparent'}, 
            {
                background: '#00000050',
                backgroundFilter: 'blur(40px)',
                duration: 1,
                ease: 'power1.inOut'
            })
    })

  return (
    <nav>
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

           <button onClick={toggleMenu} className='menu-btn'>
            menu { isOpen ? 'close' : 'Open' }
           </button>

           
        </ul>
       </div>
    </nav>
  )
}

export default NavBar