import React, { useState } from 'react'
import './Depoimentos.css'
import {testimonialsData} from '../../data/testimonialsData'
import leftArrow from '../../assets/leftArrow.png'
import rightArrow from '../../assets/rightArrow.png'
import {AnimatePresence, motion} from 'framer-motion'

function Depoimentos() {

    const transition = { type: 'spring', duration: 3};
    // Saída curta: com exitBeforeEnter o próximo depoimento só entra depois que o atual sai
    const exit = { opacity: 0, x: -100, transition: { duration: 0.4 } };
    const [selected, setSelected] = useState(0);
    const tLength = testimonialsData.length;
    return (
        <div className="Depoimentos" id="depoimentos">
            <div className="esquerda-e">
                <span>Depoimentos</span>
                <span className='stroke-text'>Opiniões</span>
                <span>dos nossos clientes</span>
                <AnimatePresence exitBeforeEnter>
                    <motion.span key={selected} initial={{opacity: 0, x: 100}} animate={{opacity: 1, x: 0}} exit={exit} transition={transition}>
                        {testimonialsData[selected].review}
                    </motion.span>
                </AnimatePresence>
                <span>
                    <span style={{color: 'var(--orange)'}}>
                        {testimonialsData[selected].name}
                    </span>{" "}
                    - {testimonialsData[selected].status}
                </span>
            </div>
            <div className="direita-d">
                <motion.div initial={{opacity: 0, x: -100}} transition={{...transition, duration: 2}} whileInView={{opacity: 1, x: 0}}></motion.div>
                <motion.div initial={{opacity: 0, x: 100}} transition={{...transition, duration: 2}} whileInView={{opacity: 1, x: 0}}></motion.div>
                
                <AnimatePresence exitBeforeEnter>
                    <motion.img key={selected} initial={{opacity: 0, x: 100}} animate={{opacity: 1, x: 0}} exit={exit} transition={transition} src={testimonialsData[selected].image} alt="" />
                </AnimatePresence>
                <div className="flecha">
                    <img 
                    onClick={() => {
                        selected === 0
                            ? setSelected (tLength - 1)
                            : setSelected ((prev) => prev - 1);
                    }}
                    src={leftArrow} alt="" />
                    <img 
                    onClick={() => {
                        selected === tLength - 1
                            ? setSelected (0)
                            : setSelected ((prev) => prev + 1);
                    }}
                    src={rightArrow} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Depoimentos