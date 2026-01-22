import { FaUserCircle, FaBell, FaBars } from 'react-icons/fa';

export default function Profil() {
    return <div className='d-flex gap-3 align-items-center mb-auto'>
        <FaBell />
        <FaBars />
        <FaUserCircle className='fs-3'/>
    </div>
}