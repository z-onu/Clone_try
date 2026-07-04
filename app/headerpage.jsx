'use client'
import sty from './page.module.css';
import Image from 'next/image';
import log from './images/m.png';
import asus from './images/asusbg.png';
import sin from './images/picon.png';
import shp from './images/shop1.png'
import srh from './images/srhicon.png'
import { useEffect } from 'react';
function Headerpage(){
    return(
        <>
        <div className={sty.nav}>
          <div className={sty.logo}>
            <Image src={log}/>
          </div>
              <ul className={sty.navas}> 
                <li className={sty.navitem}>
                 <a href="/products/laptops">PRODUCTS</a>
                </li>
                <li className={sty.navitem}>
                  <a href="/">INNOVATION</a>
                </li>
                <li className={sty.navitem}>
                  <a href="/">DOWNLOAD</a>
                </li>
                <li className={sty.navitem}>
                  <a href="/">COMMUNITY</a>
                </li>
                <li className={sty.navitem}>
                  <a href="/">SERVICE</a>
                </li>
                <li className={sty.navitem}>
                  <a href="/signin">WHERE_TO_BUY</a>
                </li>
              </ul>
            <div className={sty.logoo}>
              <Image src={asus}/>
            </div>

              <div className={sty.logop}>
                <Image src={srh}/>
                <Image src={sin}/>
                 <Image src={shp}/>
              </div>
        </div>
          <div>
            <ul className={sty.navsc}>
            <a href='/signup'>create an account for better product support!</a>
            </ul>
          </div>
        </>
    )
}
export default Headerpage;