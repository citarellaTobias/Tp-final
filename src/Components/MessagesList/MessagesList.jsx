import React, { useContext, useEffect, useState, useRef } from 'react'
import Message from '../Message/Message'
import contacts from '../../data/contactsData'
import { useParams } from 'react-router'
import { ContactDetailContext } from '../../Context/ContactDetailContext'

import './messagesList.css'
import ChatHeader from '../../Components/ChatHeader/ChatHeader'

const MessagesList = (props) => {

    
    const {isContactDetailLoading, contactDetailed, onCreateNewMessage} = useContext(ContactDetailContext)
    const [selectedContact, setSelectedContact] = useState(contacts[0])
    const messages_list_JSX = props.messages.map(
        (message) => {
        return (
            <Message
            key={message.id}
            author={message.author}
            timestamp={message.timestamp}
            content={message.content}
            id={message.id}
            />
        )
        }
    )
    const containerRef = useRef(null)
    const endRef = useRef(null)

    useEffect(() => {
        // scroll to bottom whenever messages change
        if(endRef.current){
            endRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
        } else if(containerRef.current){
            containerRef.current.scrollTop = containerRef.current.scrollHeight
        }
    }, [props.messages])

    return (

        <div className='messages-list' ref={containerRef}>
            {contactDetailed && <ChatHeader contact={contactDetailed} />}
            {messages_list_JSX}
            <div ref={endRef} />
        </div>
)
}

export default MessagesList