import { Link, NavLink } from 'react-router-dom'
import { useState } from "react"
import React from 'react'

import { List, X } from "@phosphor-icons/react"

import './Header.css'
import Logo from '../../imgs/Logos TCC/logo.png'

function Header() {

    const [abrirFechar, setAbrirFechar] = useState(false)

    function handleAbrirFecharMenu() {
        if (abrirFechar) {
            setAbrirFechar(false)
            return
        }

        setAbrirFechar(true)
    }

    return (
        <header>

            <div className="menu_mobile">
                <div className="botao_menu">
                    <button onClick={handleAbrirFecharMenu}>{abrirFechar == true ? <X size={20} /> : <List size={20} />}</button>
                    <div className='imgs_header'>
                        <img src={Logo} alt="" id='img1_header'/>
                       
                    </div>
                </div>


                <div className={`menu ${abrirFechar == true ? "" : "close"}`}>
                    <nav>
                        <ul className='separar'>
                            <li><a href={'/'}>HOME</a></li>
                            <li><a href={'/diferencial'}>DIFERENCIAL</a></li>
                            <li><a href={'/funcionamento'}>FUNCIONAMENTO</a></li>
                            <li><a href={'/equipamentos'}>EQUIPAMENTOS</a></li>
                            <li><a href={'/publico-alvo'}>PÚBLICO-ALVO</a></li>
                        </ul>
                    </nav>

                </div>
            </div>

            <div className="menu_desktop">
                <figure>
                    <img src={Logo} alt="Logo da empresa" width="150px" />
                </figure>

                <div id='naveg'>
                    <nav>
                        <a href={"/"}>HOME</a>
                        <a href={"/diferencial"}>DIFERENCIAL</a>
                        <a href={"/funcionamento"}>FUNCIONAMENTO</a>
                        <a href={"/equipamentos"}>EQUIPAMENTOS</a>
                        <a href={"/publico-alvo"}>PÚBLICO-ALVO</a>
                    </nav>
                </div>
            </div>

        </header>
    )
}

export default Header