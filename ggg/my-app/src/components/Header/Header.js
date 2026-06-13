import { Link } from "react-router-dom";
import "./Header.css"

function Header() {
    return (
        <header>
            <nav>
            
                <Link className="hed" to="/">Главная</Link>
                
                <Link className="hed" to="/about">О нас</Link>
                <Link className="hed" to="/contacts">Контакты</Link>
                
            </nav>
        </header>
    );
}

export default Header;