'use client'
import Image from 'next/image'
import sty from '../page.module.css'
import lgimg from '../images/lgnimg.png'
import asuslg from '../images/asus.png'
export default function Signin(){
    return(
        <>
        <div className={sty.supbg1}>
            <div className={sty.navsup}>
                <Image src={asuslg} alt="logo"/>
            </div>

            <div className={sty.signupCardWrap}>
                <div className={sty.signupCard}>
                    <div className={sty.signupInner}>
                        <div className={sty.leftCol}>
                            <div className={sty.imglg}>
                                <a href="/"><Image src={lgimg} alt="illustration"/></a>
                            </div>
                            <h2 className={sty.cardTitle}>One Account, All ASUS</h2>
                            <p className={sty.cardIntro}>Sign in your ASUS account and get everything you need from one portal!</p>

                            <ul className={sty.features}>
                                <li><Image src={'https://account.asus.com/img/login_icon_01.svg'} width={18} height={18} alt="icon"/> Manage the warranties of your ASUS products</li>
                                <li><Image src={'https://account.asus.com/img/login_icon_02.svg'} width={18} height={18} alt="icon"/> Download drivers and software for your products</li>
                                <li><Image src={'https://account.asus.com/img/login_icon_03.svg'} width={18} height={18} alt="icon"/> Get technical support and keep track of your repair status</li>
                                <li><Image src={'https://account.asus.com/img/login_icon_04.svg'} width={18} height={18} alt="icon"/> Quick checkout and easy order tracking</li>
                                <li><Image src={'https://account.asus.com/img/login_icon_05.svg'} width={18} height={18} alt="icon"/> Get exclusive offers and discounts</li>
                            </ul>
                        </div>

                        <div className={sty.rightCol}>
                            <form className={sty.loginForm}>
                                <h3 className={sty.formHeading}>Account Login</h3>

                                <label className={sty.formlabel}>Account</label>
                                <input className={sty.forminput} placeholder="Please enter your email" />

                                <label className={sty.formlabel}>Password</label>
                                <div className={sty.passwordRow}>
                                    <input type="password" className={sty.forminput} placeholder="Enter password" />
                                    <button type="button" className={sty.eyeBtn} aria-label="toggle password">👁️</button>
                                </div>

                                <div className={sty.rowBetween}>
                                    <label className={sty.remember}><input type="checkbox"/> Remember Me</label>
                                    <a className={sty.forgot} href="#">Forgot your password?</a>
                                </div>

                                <button type="submit" className={sty.btnSign}>Sign in</button>

                                <div className={sty.signUpLine}>
                                    Don't Have ASUS Account? <a href="#"> Sign Up Now</a>
                                </div>

                                <div className={sty.orDivider}><span>Or Sign In With</span></div>

                                <div className={sty.socialRow}>
                                    <a href="#"><Image src={'https://account.asus.com/img/openid/icon_apple.svg'} width={36} height={36} alt="apple"/></a>
                                    <a href="#"><Image src={'https://account.asus.com/img/openid/icon_fb.svg'} width={36} height={36} alt="facebook"/></a>
                                    <a href="#"><Image src={'https://account.asus.com/img/openid/icon_google.svg'} width={36} height={36} alt="google"/></a>
                                    <a href="#"><Image src={'https://account.asus.com/img/openid/icon_microsoft.svg'} width={36} height={36} alt="microsoft"/></a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}