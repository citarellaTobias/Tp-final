import React from "react";
import "./ChatHeader.css";
import contacts from "../../data/contactsData";





const ChatHeader = ({ contact }) => {

    return (
        <header className="chat-header">
            <div className="chat-header-user">
            <div className="back-button" >
                <a href="/ " ><i className="bi bi-arrow-left"></i></a>
            </div>
                <img 
                    src={contact.profile_img} 
                    alt={contact.name} 
                    className="chat-header-avatar" 
                />
                <div className="chat-header-info">
                    <h2>{contact.name}</h2>
                    <span className={`chat-status ${contact.is_connected ? "online" : "offline"}`}>
                        {contact.is_connected ? "En línea" : contact.last_time_connected}
                    </span>
                </div>
            </div>

            <div className="chat-header-actions">
                <button className="chat-header-button"><i className="bi bi-camera-video"></i></button>
                <button className="chat-header-button"><i className="bi bi-search"></i></button>
                <button className="chat-header-button"><i className="bi bi-three-dots-vertical"></i></button>
            </div>
        </header>
    );
};

export default ChatHeader;
