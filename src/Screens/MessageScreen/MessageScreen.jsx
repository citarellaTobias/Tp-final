import React, { useContext, useEffect, useState } from 'react'
import MessagesList from '../../Components/MessagesList/MessagesList'
import NewMessageForm from '../../Components/NewMessageForm/NewMessageForm'
import { useParams } from 'react-router'
import { getContactById } from '../../services/contactService'
import ContactList from '../../Components/ContactList/ContactList'
import './MessageScreen.css'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import contacts from '../../data/contactsData'
import WhatsAppSpinner from '../../Components/WhatsappSpinner/WhatsappSpinner'

function MessageScreen() {
    
    
    const {isContactDetailLoading, contactDetailed, onCreateNewMessage} = useContext(ContactDetailContext)
    const [selectedContact, setSelectedContact] = useState(contacts[0])
    return (
        <div className='message-screen'>
            <div className='message-screen__contact-list-container'>
                <ContactList/>
            </div>
            <div className='message-screen__messages-container'>
                {
                    isContactDetailLoading ? <WhatsAppSpinner />
                    : ( 
                        contactDetailed 
                        ? <MessagesList 
                            messages={contactDetailed.messages} 
                        />
                        : <span>contacto no encontrado</span>
                    )
                }
                
                <div className='messages-form-container'>
                    <NewMessageForm
                        onCreateNewMessage={onCreateNewMessage}
                    />
                </div>
            </div>
        </div>
    )
}

export default MessageScreen
