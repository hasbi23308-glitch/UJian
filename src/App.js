import logo from './logo.svg';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Home from './Pages/Home/Home';
import Profil from './Pages/Profile/Profil';
import Post from './Pages/Post/Post';
import Search from './Pages/Search/Search';

function App() {
  return (
    <div >
       <Navbar/>
       <Routes>
         <Route path="/" element= {<Home/>}/>
         <Route path="/Profile" element= {<Profil/>}/>
         <Route path="/Post" element= {<Post/>}/>
         <Route path="/Search" element= {<Search/>}/>
       </Routes>
    </div>
  );
}

export default App;
