import result from '../data/data'
import { FaStar,FaHeart } from 'react-icons/fa';
import {AnimatePresence, easeIn, easeInOut, motion} from 'framer-motion'
import { useEffect, useState } from 'react';

export default function Cards() {

    const [index_image,setindex_image] = useState(0)

    useEffect(()=>{
        let timer = setInterval(()=>{
            setindex_image((index_image) => (index_image +1)%3)
        },10000)
        return ()=>{
            clearInterval(timer)
        }
    },[])


    return <>
        <div style={{display: 'grid' , gridTemplateColumns: '1fr 1fr 1fr 1fr'}}>
            {result.map(data => 
                <div className='p-1' key={data.id} style={{margin: '50px'}}>
                    <div className='shadow d-flex overflow-hidden position-relative' style={{width: '280px',height: '300px'}} >
                        {
                            <AnimatePresence mode='wait'>
                                <motion.img key={data.images[index_image]} src={data.images[index_image]} alt=""  className='w-100 h-100 rounded-4'
                                initial={{opacity: 0,x: 100}} animate={{opacity: 1,x: 0}} exit={{opacity: 0,x: -100}}
                                transition={{duration: 0.2, ease: easeInOut}} />
                            </AnimatePresence>
                        }
                        <span className="position-absolute top-0 text-white" style={{left: '90%'}}><FaHeart/></span>
                    </div> <br />
                    <span className='fw-bold me-5'>{data.country}-{data.city}</span>  <span className=' ms-5'><FaStar/> {data.rating}</span> <br />
                    <span>Propose par: {data.owner}</span> <br />
                    <span>{data.dates}</span> <br />
                    <span className='fw-bold'>{data.price_per_night} €/par nuit</span>
                </div>
            )}
        </div>
    </>
}