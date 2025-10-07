import React, { useContext } from 'react'
import { ContactListContext } from '../../Context/ContactListContext'
import './NewMessageForm.css'
const NewMessageForm = (props) => {
    console.log(useContext(ContactListContext))
    const handleSubmit = (event) =>{
        event.preventDefault()
        const form = event.target
        const message_value = form.mensaje.value

        props.onCreateNewMessage(
            message_value
        )
    }

    return (

        <form onSubmit={handleSubmit} className='new-message-form'>
            <label htmlFor="mensaje">Enviar mensaje:</label>
            <textarea id='mensaje' name='mensaje' style={{ resize: 'none', fontSize: '100%' }} />
            <button className='btn-send'><i className='bi bi-send-fill'></i></button>
        </form>

    )
}

export default NewMessageForm 

