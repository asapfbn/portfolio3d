import { useState } from 'react';
import menuIcon from '../assets/menu.svg'
import closeIcon from '../assets/close.svg'
import {motion} from "motion/react";
function Navigation() {
    return (
        <ul className="nav-ul">
            <li className="nav-li"><a className="nav-link" href="#home">Inicio</a></li>
            <li className="nav-li"><a className="nav-link" href="#about">Sobre mí</a></li>
            <li className="nav-li"><a className="nav-link" href="#projects">Proyectos</a></li>
            <li className="nav-li"><a className="nav-link" href="#experience">Experiencia</a></li>
            <li className="nav-li"><a className="nav-link" href="#contact">Contacto</a></li>
        </ul>
    )
}
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    return <div className= 'fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-transparent'>
        <div className="c-space flex items-center justify-between py-2 sm:py-5">
            <a className="text-xl font-bold transition-colors text-neutral-400 hover:text-white">@asafbpn</a>
            <button onClick={() => setIsOpen(!isOpen)} className='flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden'> 
                <img src={isOpen ? closeIcon : menuIcon} className="w-6 h-6" alt="toggle" />
            </button>
            <nav className='hidden sm:flex'> <Navigation /> </nav>
        </div>
        {isOpen && (<motion.div className='block overflow-hidden text-center sm:hidden' initial={{ opacity:0, x: -10}} animate={{opacity:1, x:0}} style={{maxHeight:"100vh"}} transition={{duration: 1}}>
            <nav className='pb-5'> <Navigation /> </nav>
        </motion.div>)}
    </div>;
};

export default Navbar