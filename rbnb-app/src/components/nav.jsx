import { Link } from "react-router-dom"

export default function Nav() {
    return <nav>
        <Link to='/' className="m-2  text-black fw-bold text-decoration-none">Logements</Link>
        <Link to='/' className="m-2  text-black text-decoration-none ">Experiences</Link>
        <Link to='/' className="m-2  text-black text-decoration-none ">Experience en lignes</Link>
    </nav>
}