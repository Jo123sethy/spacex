import React from "react";
import Navbar from './navbar/Navbar';
import Footer from './footer/Footer'

const Home = (props) => {
  const items = props.items;

  return (
    <div>
      <div>
        <div className='navbar'>
          <Navbar />
        </div>
        {items.map((item, index) => (
          <div key={index} className="card">
             <div className="img-container">
             {item.video ? (
                <video
                    className="bg-video"
                    src={item.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                 />
           ) : (
           <img src={item.image} alt={item.title} className="bg-img" />
        )}
             <div className="overlay">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <div className="btn">
                  <a href="https://youtu.be/gWMYYu8ijoI?si=0ny9A5g2vU4zTcSl" target="_blank" rel="noopener noreferrer">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
          </div>
        </div>
        ))}
        <div className="footerdetails">
          <Footer/>
        </div>
      </div>
    </div>
  );
};

export default Home;
