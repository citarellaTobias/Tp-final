import React from 'react';
import './Message.css';

function Message({ author, content, timestamp }) {
    const isOwnMessage = author.trim().toLowerCase() === 'yo';

    return (
        <div className={`message-container ${isOwnMessage ? 'message-container--right' : 'message-container--left'}`}>
            <div className={`message-bubble ${isOwnMessage ? 'message-bubble--right' : 'message-bubble--left'}`}>
                <p className="message-text">{content}</p>
                <span className="message-timestamp">{timestamp}</span>
            </div>
        </div>
    );
}

export default Message;
