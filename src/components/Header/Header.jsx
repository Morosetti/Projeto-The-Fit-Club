import React from 'react'
import './Header.css'
import Logo from '../../assets/logo.png'
import Bars from '../../assets/bars.png'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-scroll'
import { useIsMobile } from '../../hooks/useIsMobile'

const Header = () => {
  const mobile = useIsMobile();
  const [menuOpened, setMenuOpened] = useState(false);
  const menuRef = useRef(null);

  // No celular, fecha o menu aberto ao tocar fora dele
  useEffect(() => {
    if (!menuOpened) return;
    const closeOnOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpened(false);
    };
    document.addEventListener('pointerdown', closeOnOutside);
    return () => document.removeEventListener('pointerdown', closeOnOutside);
  }, [menuOpened]);

  // Ao voltar para o tamanho de computador, o menu do celular não deve continuar aberto
  useEffect(() => {
    if (!mobile) setMenuOpened(false);
  }, [mobile]);

  return (
    <div className="header">
        <img src={Logo} alt="" className="logo" />
        {menuOpened === false && mobile === true ? (
          <div 
            style={{
              backgroundColor: 'var(--appColor)', 
              padding: '0.5rem', 
              borderRadius: '5px'
            }}
            onClick={()=> setMenuOpened(true)}
          >
            <img src={Bars} alt="" style={{width: '1.5rem', height: '1.5rem'}} />
          </div>
        ) : ( 
          <ul className='header-menu' ref={menuRef}>
            <li><Link onClick={()=>setMenuOpened(false)} activeClass='active' to='home' spy={true} smooth={true}>Home</Link></li>
            <li><Link onClick={()=>setMenuOpened(false)} to='programs' spy={true} smooth={true}>Programas</Link></li>
            <li><Link onClick={()=>setMenuOpened(false)} to='motivos' spy={true} smooth={true}>Porque nós?</Link></li>
            <li><Link onClick={()=>setMenuOpened(false)} to='planos' spy={true} smooth={true}>Planos</Link></li>
            <li><Link onClick={()=>setMenuOpened(false)} to='depoimentos' spy={true} smooth={true}>Depoimentos</Link></li>
        </ul>
        )}
        
    </div>
  )
}

export default Header