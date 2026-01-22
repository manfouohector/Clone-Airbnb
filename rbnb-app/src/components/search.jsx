import { FaSearch } from 'react-icons/fa';

export default function Search() {
    return<> <div className="pt-2 border-1 d-flex rounded-5 align-items-center justify-content-around shadow"
            style={{fontSize: "12px",border: "1px solid gray",marginLeft: "30%",width: "600px",height: "70px"}}>
        <p className=" me-4">
            <span className=" fw-bold">Destination</span> <br />
            <span>Rechercher une destination</span>
        </p>
          <p className="me-4">
            <span className=" fw-bold">Arrivee</span> <br />
            <span>Quand ?</span>
        </p>
          <p className="me-4">
            <span className=" fw-bold">Depart</span> <br />
            <span>Quand ?</span>
        </p>
            <p className="me-4">
            <span className=" fw-bold">Voyageurs</span> <br />
            <span>Ajouter un voyage</span>
        </p>
        <p className="pt-3 text-center rounded-circle" style={{backgroundColor: "red",color: "white",width: "50px",height: "50px"}}>
            <FaSearch className='fs-5'/>
        </p>
    </div>
    <br />
    <hr />
    </>
}