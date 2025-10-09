import React from 'react'
import ContactList from '../../Components/ContactList/ContactList'
import './HomeScreen.css'
const HomeScreen = () => {
    return (
        <div className='home-screen-container'>
            <div className='contact-list'>
                <ContactList/>
            </div>
            <div className='home-screen-right'>
                <div className='home-screen-right-content'>
                    <h1>Selecciona un chat para comenzar</h1>
                    <span><i className="bi bi-lock"></i>Tus mensajes personales están cifrados de extremo a extremo</span>
                </div>
            </div>
        </div>
    )
}

export default HomeScreen  

