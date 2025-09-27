import { Link } from "react-router-dom";
import style from './Navbar.module.css'

function Navbar(params) {
    return (
        <div className={style.container}>

            <div className={style.logo}>
                <h1>&#9829;</h1>
            </div>
            

            <div className={style.text}>
                <Link to="/Home" className={style.Link}>
                    <h1>Home</h1>
                </Link>
                <Link to="/Search" className={style.Link}> 
                <h1>Search</h1>
                </Link>
                <Link to="/Post" className={style.Link}>
                <h1>Post</h1></Link>
                <Link to="/Profile" className={style.Link}>
                <h1>Profile</h1>
                </Link>
                

            </div>

        </div>
    )
}

export default Navbar;