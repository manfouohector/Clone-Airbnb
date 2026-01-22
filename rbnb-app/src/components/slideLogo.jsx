import { FaUmbrellaBeach, FaMotorcycle, FaBinoculars
,FaArrowLeft, FaArrowRight,FaFilter
 } from "react-icons/fa";
import {
  MdPool,
} from 'react-icons/md';
import {
  GiSurfBoard, GiDiamondRing, GiFarmTractor, GiBarn, GiSkier,
  GiWaterSplash, GiWoodCabin, GiTreehouse, GiCampingTent,
  GiIsland, GiMountainCave, GiGrapes, GiPineTree,
} from 'react-icons/gi';

import {delay, motion} from 'framer-motion'
import { useState } from "react";

export  default function SliderLogo() {
    
    const [index,setIndex]   = useState(0)
    const tab = ['Bord de mer','Piscine','Avec vue','Surf','Luxe','Campagne','A deux roues',
    'A la ferme','Au pied des pistes','Lacs','Cabanes','Cabanes perchées','Camping','Ile',
    'Montagnes','Vignobles','Forets']
    const tab_icon = [<FaUmbrellaBeach />,<FaMotorcycle/>,<FaBinoculars/>,<MdPool/>,<GiSurfBoard/>,<GiDiamondRing/>,<GiFarmTractor/>,
    <GiBarn/>,<GiSkier/>,<GiWaterSplash/>,<GiWoodCabin/>,<GiTreehouse/>,<GiCampingTent/>,<GiIsland/>,
    <GiMountainCave/>,<GiGrapes/>,<GiPineTree/>]
    
    const handleClick = ()=>{
        index > -400 ? setIndex(index => index - 100) :''
    }
    const handleClick2 = ()=>{
        index <0 ? setIndex(index => index + 100)  : ''
    }

    let i = 0;

    return<> 
        <div className="h-auto d-flex justify-content-evenly overflow-hidden"
            style={{margin: '0px 130px 0px 80px',marginTop:'30px'}}>
                {
                    tab.map(items => 
                        <motion.button key={items} className="bg-white border-0" animate={{x: index}} 
                        style={{fontSize: '12px',minWidth: '100px'}}>
                            <span className="fw-bold fs-4">{tab_icon[i]}</span> <br />
                            {i++}
                            <span style={{fontSize: "12px"}}>{items}</span>
                        </motion.button>
                    )
                }
        </div>
        <div className="w-100 text-end position-absolute" style={{top: '33%',right: '2%'}}>
            <button onClick={handleClick2} className="btn btn-primary mx-1">< FaArrowRight/></button>
            <button className="btn btn-outline-warning"><FaFilter/> filtre</button>
        </div>
        <div className="position-absolute" style={{top: '33%',left: '2%'}}>
            <button onClick={handleClick} className="btn btn-secondary"><FaArrowLeft /></button>
        </div>
    </>
}