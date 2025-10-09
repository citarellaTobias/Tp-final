import React, { useContext, useRef } from 'react'
import { ContactListContext } from '../../Context/ContactListContext'
import './NewMessageForm.css'
const NewMessageForm = (props) => {
    console.log(useContext(ContactListContext))
    const textareaRef = useRef(null)

    const handleSubmit = (event) =>{
        event.preventDefault()
        const form = event.target
        const message_value = form.mensaje.value

        if(message_value && message_value.trim() !== ''){
            props.onCreateNewMessage(
                message_value
            )
            if(textareaRef.current){
                textareaRef.current.value = ''
            }
        }
    }

    const handleKeyDown = (e) => {
        if(e.key === 'Enter' && !e.shiftKey){
            e.preventDefault()
            const form = e.target.form
            if(form){
                form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))
            }
        }
    }
    


    return (

        <form onSubmit={handleSubmit} className='new-message-form'>
    <textarea 
        id='mensaje' 
        name='mensaje' 
        ref={textareaRef}
        onKeyDown={handleKeyDown}
        className='message-input' 
        placeholder='Escribí un mensaje...' 
        rows={1}
    />
    <button className='btn-send' type='submit'>
        <i className='bi bi-send-fill'></i>
    </button>
</form>


    )
}

export default NewMessageForm 

