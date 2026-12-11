import React from 'react'
import './Programs.css'
import {programsData} from '../../data/programsData'
import RightArrow from '../../assets/rightArrow.png'
import { scrollTo } from '../../utils/scrollTo'


export const Programs = () => {
  return (
    <div className="Programs" id="programs">
        <div className="programs-header">
            <span className='stroke-text'>Explore</span>
            <span>Nossos</span>
            <span className='stroke-text'>Programas</span>
        </div>

        <div className="program-categories">
          {programsData.map((program)=>(
            <div className="category" onClick={() => scrollTo('join-us')}>
              {program.image}
              <span>{program.heading}</span>
              <span>{program.details}</span>
              <div className="join">
                <span>Participe Agora</span>
                <img src={RightArrow} alt="" />
              </div>
            </div>
          ))}
        </div>
    </div>
  )
}
