import React from 'react'
import imgLogo from "../assets/ps5/ai-generated-8785421_1280.jpg";
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const Footer = () => {

  return (

    <div className='flex flex-col items-center justify-center mt-40'>

        <div className='flex items-center gap-1.5'>

            <div className="w-24 h-24 border-2 flex items-center justify-center rounded-full mt-2"  style={{ backgroundColor: "rgb(255,60,0)" }} >
                <img src={imgLogo} alt="" className="w-20 h-20 rounded-full" />
            </div>
            <h1 className="ml-4 font-bold text-4xl" style={{ fontFamily: "Creepster",textShadow: "2px 2px rgb(255,60,0)",}}  >
                PLAY-SHOP
            </h1>

        </div>

        <ul className='flex gap-10 mt-5'>
            <li>Company</li>
            <li>Products</li>
            <li>Office</li>
            <li>About</li>
            <li>Contact</li>
        </ul>

        <div className='flex gap-10 mt-5'>
            <InstagramIcon />
            <PinterestIcon />
            <WhatsAppIcon />
        </div>
        <p className='mt-5'>
            Copyright @ 2025 - All Right Reserved
        </p>

    </div>

  )
}

export default Footer