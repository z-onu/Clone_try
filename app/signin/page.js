 'use client'
import Image from 'next/image'
import sty from '../page.module.css'
import log from '../images/m.png';
export default function Signin(){
    return(
    <>
    <div className={sty.supbg}>
    <div className={sty.nav}>
          <div className={sty.logo}>
            <Image src={log}/>
          </div>
    </div>
    <div className={sty.full}>
        <div className={sty.main1}>
            <form>
                
                    <div className={sty.i1}>
                    <i>Account Login</i>
                    </div>
                    <div className={sty.formgroup1}>
                         <label className={sty.formlabel}>Acount</label>
                         <br/>
                          <input className={sty.forminput}/>
                          <br/>
                          <i>Please enter your email</i>
                    </div>
                    <br/>
                    <div className={sty.formgroup1}>
                     <label className={sty.formlabel}>Password</label>
                     <br/>
                        <input type="password" className={sty.forminput}/>
                    </div>
                    <br/>
                    <br/>
                     <div className={sty.formgroup1}>
                        <label className={sty.formlabel}></label>
                            <button type="submit" className={sty.btn1}>Sign up</button>
                    </div>
                
        
            </form>

        </div>
        </div>
        </div>
        </>
        
    )
}