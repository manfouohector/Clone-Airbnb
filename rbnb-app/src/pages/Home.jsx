import { FaAirbnb } from 'react-icons/fa';
import Nav from '../components/nav'
import Profil from '../components/profil'
import Search from '../components/search'
import SliderLogo from '../components/slideLogo'
import Cards from '../components/cards'
import Footer  from '../components/footer';


export default  function Home() {
    return <>
        <div className="mt-3 container w-100 d-flex justify-content-between p-1">
            <p>
                <FaAirbnb size={40} color="#FF5A5F"/> 
                <span style={{color: "#FF5A5F",fontWeight:'bold'}}>airbnb</span>
            </p>
            <Nav/>
            <Profil/>
        </div>
        <Search/>
        <SliderLogo/>
        <br />
        <Cards/>
        <br />
        <hr />
        <br />
        <Footer/>
    </>
}