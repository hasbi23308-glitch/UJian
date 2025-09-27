import { data, Link, useNavigate } from "react-router-dom";
import style from './Home.module.css'
import Navbar from "../../Component/Navbar";
import { useEffect } from "react";

function Home(params) {
    return(
        <div>
            <h1>ini home</h1>
        </div>
    )
    const navigate = useNavigate();

    function goToProfil(params) {
        navigate("/Profil")
    }

    function goToPost(params) {
        navigate("/Post")
    }

    function goToSearch(params) {
        navigate("/Search")
    }

  

    

}

export default Home;