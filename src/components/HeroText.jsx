import { motion } from "motion/react";
import { FlipWords } from "./FlipWords";


const HeroText = () => {
    const words = ["Experimental", "Moderno", "Escalable"];
    const variants = {
        hidden:{opacity: 0, y: -50},
        visible:{opacity: 1, y: 0}
    };
    return (
        <div className="z-10 mt-20 text-center sm:mt-40 md:text-left rounded-3xl bg-clip-text">
            {/*Desktop View */}
            <div className="hidden md:flex flex-col c-space">
                <motion.h1 
                    className="text-4xl font-medium"
                    initial="hidden"
                    animate="visible"
                    variants={variants}
                    transition={{ delay: 1 }}
                >
                    Bienvenido, soy Fabián
                </motion.h1>
                <div className="flex flex-col items-start">
                    <motion.p 
                    className="text-5xl font-medium text-neutral-300"
                    initial="hidden"
                    animate="visible"
                    variants={variants}
                    transition={{ delay: 1.2 }}
                    >
                        Un Desarrollador <br /> Front End
                    </motion.p>
                    <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={variants}
                    transition={{ delay: 1.5 }}
                    >
                        <FlipWords words={words} className={"font-black text-white text-7xl"}/>
                    </motion.div>
                    <motion.p className="text-4xl font-medium text-neutral-300"
                    initial="hidden"
                    animate="visible"
                    variants={variants}
                    transition={{ delay: 1.8 }}
                    >
                        Házlo diferente
                    </motion.p>
                </div>
            </div>
            {/*Mobile View */}
            <div className="flex flex-col space-y-4 mt-0 md:hidden md:mt-0">
                <motion.p
                    className= "text-2xl font-medium"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1 }}
                >
                 Bienvenido, soy Fabián   
                </motion.p>  
                <div>
                    <motion.p 
                    className= "text-3xl font-medium text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.2 }}
                    >
                        Un Desarrollador <br />Front End
                    </motion.p>
                    <motion.div
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.5 }}
                    >
                        <FlipWords 
                        words={words} 
                        className={"font-black text-white text-5xl"}
                         />
                    </motion.div>
                    <motion.p className="text-2xl font-medium text-neutral-300"
                    initial="hidden"
                    animate="visible"
                    variants={variants}
                    transition={{ delay: 1.8 }}
                    >
                        Házlo diferente
                    </motion.p>
                </div>     
            </div>
            
        </div>
    );
};

export default HeroText
