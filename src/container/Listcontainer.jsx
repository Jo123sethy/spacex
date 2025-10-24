import React from 'react'
import Spacexlogo from '../assets/images/spacexlogo.png'
import Sidebar from '../assets/images/Menu.png'
const List = () => {
  //! Array for Navalist:
   const list=["FALCON 9","FALCON HEAVY","DRAGON","STARSHIP","HUMANSPACEFLIGHT","RIDESHARE","STARSHIELD", "STARLINK"]

  return (
    <div className="navbar">
        <div className="logo">
            <img src={Spacexlogo} alt="Navbar Logo" />
        </div>
        <div className='list-container'>       
           {list.map((serial, index) => (
          <p key={index}>{serial}</p>
          ))}
        </div>
        <div className="shop">SHOP
          <div className="sideicon">
            <img src={Sidebar} alt="sidebar"/>
          </div>
        </div>
    </div>  
  )
}

export default List