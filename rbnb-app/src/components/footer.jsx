import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
    return <div style={{marginBottom: '50px'}}>
        <div className="d-flex justify-content-around w-100" style={{fontSize: '12px'}}>
            <div>
                <h6>Assistance</h6> <br/>
                <a>Centre d'aide</a> <br/> <br/>
                <a>Centre d'aide</a> <br/> <br/>
                <a>Liens contre la discrimination</a> <br/> <br/>
                <a>Assistance handicape</a> <br/> <br/>
                <a>Option d'annulation</a> <br/> <br/>
            </div>
            <div>
                <h6>Accueil de voyages</h6>  <br/>
                <a>j'ai un precedent de voisinages</a> <br/> <br/>
                <a>Mettez-vos hebergement sur Airbnb</a> <br/> <br/>
                <a>Airbnb pour les hotes</a> <br/> <br/>
                <a>Ressources pour les hotes</a> <br/> <br/>
                <a>Forum de la communaute</a> <br/> <br/>
            </div>
            <div>
                <h6>Airbnb</h6> <br/>
                <a>Nouveautes</a> <br/> <br/>
                <a>AirCover</a> <br/> <br/>
                <a>Nouvelles fonctionnalitées</a> <br/> <br/>
                <a>Carrières</a> <br/> <br/>
                <a>Investisseurs</a> <br/> <br/>
            </div>
        </div>
        <hr />
        <a href="" className="mx-5">&copy; Airbnb inc Confidentialite Conditions générale Fonctionnement du site . 
            Plan du site Infos sur l'entreprise</a>
        <a href="" className="fw-bold" style={{marginLeft: '300px'}}>Français (FK) € EUR 
            <span className='mx-3'><FaFacebook/></span>
            <span className='mx-3'><FaTwitter/></span>
            <span className='mx-3'><FaInstagram/></span>
        </a> 
    </div>
}