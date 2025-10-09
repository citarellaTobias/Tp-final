import React, { useContext } from 'react'
import { getAllContacts } from '../../services/contactService'
import { Link } from 'react-router'
import { ContactListContext } from '../../Context/ContactListContext'
import WhatsAppSpinner from '../WhatsappSpinner/WhatsappSpinner'
import './ContactList.css' 

const ContactList = () => {
    const { contactList, isContactListLoading, onChangeSearchTerm, searchTerm} = useContext(ContactListContext)

    return (
        <div>
            <aside className='contact-list-header'>
                <div className='contact-list-header-upper'>
                    <h1>WhatsApp</h1>
                    <div className='contact-list-header-buttons-right'>
                    <a href='' className=''><i className="bi bi-three-dots-vertical"></i></a>
                    <a href='' className=''><i className="bi bi-plus-square"></i></a>
                    </div>
                </div>
                <div className='contact-list-header-down'>
                    <div>
                        <form className='contact-list-search-form'>
                        <i className="bi bi-search"></i>
                        <input type='text' placeholder='Search or start new chat' className='contact-list-search-input' />
                        </form>
                    </div>
                    <div className='contact-list-header-buttons-filters'>
                        <button>All</button>
                        <button>Unread</button>
                        <button>Favorites</button>
                        <button>Groups</button>
                    </div>
                </div>
                <div className='c'> 
                    {
                        isContactListLoading
                            ? <WhatsAppSpinner />
                            : contactList.map(
                                (contact) => {
                                    return <ContactItem
                                        contact={contact}
                                        key={contact.id}
                                    />
                                }
                            )
                    }
                </div>
            </aside>
        </div>
    )
}

const ContactItem = (props) => {
    const contact = props.contact
    return (
        <Link to={'/contacto/' + contact.id} > 
        <div className='contact-item'>
           <div> <img src={contact.profile_img}  className='profile-img'/> </div>
            <div className='contact-item-info'>
            <h2 className='contact-name'>{contact.name}</h2>
        {contact.messages?.length > 0 && ( 
                <span className='contact-last-message'>
                    {contact.messages[contact.messages.length - 1].content}
                </span>
                )
            }
            
            </div>
            
            <div className='contact-last-message-time'>
                {contact.messages?.length > 0 && (
            <span className='contact-item-timestamp' >{contact.messages[contact.messages.length - 1].timestamp}</span>        
        )
        }</div>
        </div>
        
        </Link>
    )
}

export default ContactList