import React, {useState} from "react";
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }
    return (
        <header className="navbar">
            <nav className="navbar-desktop">
                <a href="" className="bi bi-chat-left-text-fill"></a>
                <a href="" className="bi bi-opencollective"></a>
                <a href="" className="bi bi-chat-dots"></a>
                <a href="" className="bi bi-people"></a>
            </nav>
            <button
                className="btn-menu"
                onClick={toggleMenu}
                >menu</button>

                {
                    isOpen && 
                    <nav className="navbar-mobile">
                        <a href="">Link 1</a>
                        <a href="">Link 2</a>
                        <a href="">Link 3</a>
                        <a href="">Link 4</a>
                    </nav>
                }
                <div className="user-interface">
                    <a href=""><i className="bi bi-gear"></i></a>
                    <a href=""><img src="../public/messi.jpg" className="user-pfp"/></a>
                </div>
        </header>
    )
}

export default Navbar;
    