import React, { useState } from "react";
import "./Navbar.css";
import phone from "../pictures/call.png";
import twemoji_flag from "../pictures/twemoji_flag-nigeria.png";
import logo from "../pictures/mlogo.png";
import search from "../pictures/search.png";
import heart from "../pictures/heart.png";
import iton from "../pictures/icon.png";
import plant from "../pictures/plant.png";
import right from "../pictures/arrow-right.png";
import nike from "../pictures/nike.png";
import north from "../pictures/north.png";
import lotus from "../pictures/lotus.png";
import zara from "../pictures/zara.png";
import plus from "../pictures/icon (1).png";
import fruit from "../pictures/fruit.png";
import beans from "../pictures/beans.png";
import apple from "../pictures/apple.png";
import cart from "../pictures/cart.png";
import smily from "../pictures/smily.png";
import box from "../pictures/box.png";
import game from "../pictures/game.png";
import onion from "../pictures/onion.png"
import pumpkin from "../pictures/pumkin.png"
import arrowup from "../pictures/arrow-up-right.png"
import woman from "../pictures/woman.png"
import ricebag from "../pictures/ricebag.png"
import beansbag from "../pictures/beansbag.png"
import garri from "../pictures/garri.png"
import ewedu from "../pictures/ewedu.png"
import star from "../pictures/star.png"
import bcart from "../pictures/bcart.png"
import flower from "../pictures/flower.png"
import facebook from "../pictures/facebook.png"
import twitter from "../pictures/twitter.png"
import instagram from "../pictures/instagram.png"
import linkin from "../pictures/linkin.png"
const Navbar = () => {
  const { menuOpen, setMenuOpen } = useState(false);
  return (
    <div>
      <div className="heading">
        <div className="phone">
          <img className="phone-icon" src={phone} alt="" />
          <p className="phone-number">+234 7065292789</p>
        </div>
        <div className="items">
          <p className="discount">Get 50% Off on Selected Items</p>
          <p className="shop-now">Shop Now</p>
        </div>
        <div className="off">
          <select className="language">
            <option>EN</option>
          </select>
          <div className="phone">
            <img className="flag" src={twemoji_flag} alt="" />
            <select className="nigeria">
              <option>
                <p>Nigeria</p>
              </option>
            </select>
          </div>
        </div>
      </div>
      <div className="plane">
        <img src={logo} alt="" />
      </div>
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>
      <div className={`categories ${menuOpen ? "open" : ""}`}>
        <p>Fruits</p>
        <p>Vegetables</p>
        <p>Grains</p>
      </div>
      <div className="search">
        <button className="here">
          <img className="searchicon" src={search} alt="" />
          <p className="search-text">Search here...</p>
        </button>
        <img src={heart} alt="" />
        <img src={iton} alt="" />
      </div>
      <div className="inss">
        <button className="login">Login</button>
        <button className="signup">Sign Up</button>
      </div>
      <div className="line">
        <div>
          <button className="endless">ENDLESS SUMMER SALE</button>
          <p className="itams">
            Up to 20% off <br /> on all items till <br /> September 11
          </p>
          <button className="shap">
            <p>Shop now</p>
            <img src={right} alt="" />
          </button>
        </div>
      </div>
      <div className="lineMobile">
        <div>
          <button className="endlessMobile">ENDLESS SUMMER SALE</button>
          <p className="itamsMobile">
            Up to <span>20% off</span> <br /> on all items till <br /> <span>September 11</span>
          </p>
          <button className="shapMobile">
            <p>Shop now</p>
            <img className="rightMobile" src={right} alt="" />
          </button>
        </div>
      </div>
      <div className="brands">
        <p className="brand">Brands</p>
        <div className="bran">
          <img className="nike" src={nike} alt="" />
          <img className="north" src={north} alt="" />
          <img className="lotus" src={lotus} alt="" />
          <img className="zara" src={zara} alt="" />
          <img className="nike" src={nike} alt="" />
          <img className="north" src={north} alt="" />
          <img className="lotus" src={lotus} alt="" />
        </div>
      </div>
      <div className="brandsMobile">
        <p className="brandMobile">Brands</p>
        <div className="bran">
          <img className="nikeMobile" src={nike} alt="" />
        <img className="north" src={north} alt="" />
          <img className="lotus" src={lotus} alt="" />
          <img className="zara" src={zara} alt="" />
          <img className="nike" src={nike} alt="" />
          <img className="north" src={north} alt="" />
          <img className="lotus" src={lotus} alt="" />
        </div>
      </div>
      <div className="etc">
        <div className="gories">
          <p className="cate">Categories</p>
          <div className="plut">
            <p>View all</p>
            <img className="plusna" src={plus} alt="" />
          </div>
        </div>
        <div className="fast">
          <button className="selling">Fast Selling</button>
          <div>
            <p className="tables">Fresh Vegetables </p>
            <p className="raging">
              Raging from Efo, Ewedu, Gbure, Carrots...e.t.c
            </p>
            <button>
              {" "}
              <button className="shan">
                <p>Shop now</p>
                <img src={right} alt="" />
              </button>
            </button>
          </div>
        </div>
        <div className="beans">
          <div>
            <p className="grains">Grains</p>
            <p className="raging">
              Raging from Efo, Ewedu, Gbure, Carrots...e.t.c
            </p>
            <button className="shan">
              <p>Shop now</p>
              <img src={right} alt="" />
            </button>
          </div>
        </div>
        <div className="apple">
          <div>
            <p className="grains">Fresh Fruits</p>
            <p className="raging">
              Raging from Efo, Ewedu, Gbure, Carrots...e.t.c
            </p>
            <button className="shan">
              <p>Shop now</p>
              <img src={right} alt="" />
            </button>
          </div>
        </div>
      </div>
      <div className="etcMobile">
        <div className="goriesMobile">
          <p className="cateMobile">Categories</p>
          <div className="plutMobile">
            <p>View all</p>
            <img className="plusnaMobile" src={plus} alt="" />
          </div>
        </div>
        <div className="fastMobile">
          <button className="sellingMobile">Fast Selling</button>
          <div>
            <p className="tablesMobile">Fresh Vegetables </p>
            <p className="ragingMobile">
              Raging from Efo, Ewedu, Gbure, Carrots...e.t.c
            </p>
              <button className="shanMobile">
                <p>Shop now</p>
                <img className="rightMobile" src={right} alt="" />
              </button>
          </div>
        </div>
        <div className="beansMobile">
          <div>
            <p className="grainsMobile">Grains</p>
            <p className="ragingMobile">
              Raging from Efo, Ewedu, Gbure, Carrots...e.t.c
            </p>
            <button className="shanMobile">
              <p>Shop now</p>
              <img className="rightMobile" src={right} alt="" />
            </button>
          </div>
        </div>
        <div className="appleMobile">
          <div>
            <p className="grainsMobile">Fresh Fruits</p>
            <p className="ragingMobile">
              Raging from Efo, Ewedu, Gbure, Carrots...e.t.c
            </p>
            <button className="shanMobile">
              <p>Shop now</p>
              <img className="rightMobile" src={right} alt="" />
            </button>
          </div>
        </div>
      </div>
      <div className="best">
        <p className="provide">
          We provide the <br />
          best customer experiences
        </p>
        <div className="rantee">
          <div>
            <img src={cart} alt="" />
            <p className="ducts">Fresh Products</p>
            <p className="bock">
              We ensure money-back guarantee if <br /> the product is
              counterfeit
            </p>
          </div>
          <div>
            <img src={smily} alt="" />
            <p className="ducts">Satisfaction Guarantee</p>
            <p className="bock">
              We ensure money-back guarantee if <br /> the product is
              counterfeit
            </p>
          </div>
          <div>
            <img src={box} alt="" />
            <p className="ducts">New Arrival Everyday</p>
            <p className="bock">
              We ensure money-back guarantee if <br /> the product is
              counterfeit
            </p>
          </div>
          <div>
            <img src={game} alt="" />
            <p className="ducts">Fast & Free Shipping</p>
            <p className="bock">
              We ensure money-back guarantee if <br /> the product is
              counterfeit
            </p>
          </div>
        </div>
      </div>
      <div className="bestMobile">
        <p className="provideMobile ">
          We provide the <br />
          best customer experiences
        </p>
        <div className="rantee">
          <div>
            <div>
              <img src={cart} alt="" />
              <p className="ductsMobile">New Arrival Everyday</p>
              <p className="bockMobile">
                We ensure money-back guarantee if the product is
                counterfeit
              </p>
            </div>
            <div>
              <img src={smily} alt="" />
              <p className="ductsMobile">New Arrival Everyday</p>
              <p className="bockMobile">
                We ensure money-back guarantee if the product is
                counterfeit
              </p>
            </div>
          </div>
          <div>
            <div>
              <img src={box} alt="" />
              <p className="ductsMobile">New Arrival Everyday</p>
              <p className="bockMobile">
                We ensure money-back guarantee if the product is
                counterfeit
              </p>
            </div>
            <div>
              <img src={game} alt="" />
              <p className="ductsMobile">New Arrival Everyday</p>
              <p className="bockMobile">
                We ensure money-back guarantee if the product is
                counterfeit
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="market">
        <div className="onion">
         <div className="prob">
           <button className="eight">UP TO 80% OFF</button>
          <img src={arrowup} alt="" />
         </div>
         <div className="rod">
          <p className="sho">Shops from popular <br/> Collection</p>
           <button className="sha">
              <p>Shop now</p>
              <img className="rightw" src={right} alt="" />
            </button>
         </div>
        </div>
        <div>
        <div className="pumkin">
          <button className="twenty">UP TO 20% OFF</button>
          <p className="arm">Fresh Tomatoes from <br/> the farm</p>
          </div>
          <div className="woman">
          <button className="twenty">UP TO 20% OFF</button>
          <p className="arm">Fresh Tomatoes from <br/> the farm</p>
          </div>
        </div>
      </div>
       <div className="marketMobile">
        <div className="onionMobile">
         <div className="probMobile">
           <button className="eightMobile">UP TO 80% OFF</button>
          <img className="arrowupMobile" src={arrowup} alt="" />
         </div>
         <div>
          <p className="shoMobile">Shops from popular <br/> Collection</p>
           <button className="shaMobile">
              <p>Shop now</p>
              <img className="rightwMobile" src={right} alt="" />
            </button>
         </div>
        </div>
        <div>
        <div className="pumkinMobile">
          <button className="twentyMobile">UP TO 20% OFF</button>
          <p className="armMobile">Fresh Tomatoes from <br/> the farm</p>
          </div>
          <div className="womanMobile">
          <button className="twentyMobile">UP TO 20% OFF</button>
          <p className="armMobile">Fresh Tomatoes from <br/> the farm</p>
          </div>
        </div>
      </div>
      <div className="popu">
        <p className="pular">Popular</p>
        <select className="ore">
          <option>View more</option>
        </select>
      </div>
      <div className="popuMobile">
        <p className="pularMobile">Popular</p>
        <select className="oreMobile">
          <option>View more</option>
        </select>
      </div>
      <div className="pop">
        <div className="ceba">
          <img src= {ricebag} alt="" />
          <div className="popu">
          <p className="heels">Court Heels</p>
          <p className="ninety"><span>$</span>95<span>.00</span></p></div>
          <p className="silettos">Red Silettos</p>
          <div className="starty">
            <div>
              <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            </div>
            <p className="ninetyone">(91)</p>
          </div>
          <button className="tocart">
           <div><img className="bcart" src={bcart} alt=""/></div>
            <p className="addt">Add to Cart</p>
          </button>
        </div>
        <div className="ceba">
          <img src= {beansbag} alt="" />
          <div className="popu">
          <p className="heels">Court Heels</p>
          <p className="ninety"><span>$</span>95<span>.00</span></p></div>
          <p className="silettos">Red Silettos</p>
          <div className="starty">
            <div>
              <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            </div>
            <p className="ninetyone">(91)</p>
          </div>
          <button className="tocart">
           <div><img className="bcart" src={bcart} alt=""/></div>
            <p className="addt">Add to Cart</p>
          </button>
        </div>
        <div className="ceba">
          <img src= {garri} alt="" />
          <div className="popu">
          <p className="heels">Court Heels</p>
          <p className="ninety"><span>$</span>95<span>.00</span></p></div>
          <p className="silettos">Red Silettos</p>
          <div className="starty">
            <div>
              <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            </div>
            <p className="ninetyone">(91)</p>
          </div>
          <button className="tocart">
           <div><img className="bcart" src={bcart} alt=""/></div>
            <p className="addt">Add to Cart</p>
          </button>
        </div>
        <div className="eba">
          <img src= {ewedu} alt="" />
          <div className="popu">
          <p className="heels">Court Heels</p>
          <p className="ninety"><span>$</span>95<span>.00</span></p></div>
          <p className="silettos">Red Silettos</p>
          <div className="starty">
            <div>
              <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            </div>
            <p className="ninetyone">(91)</p>
          </div>
          <button className="tocart">
           <div><img className="bcart" src={bcart} alt=""/></div>
            <p className="addt">Add to Cart</p>
          </button>
        </div>
      </div>
      <div className="popMobile">
       <div className="lems">
         <div className="cebaMobile">
          <img className="ricebagMobile" src= {ricebag} alt="" />
          <div className="popu">
          <p className="heelsMobile">Court Heels</p>
          <p className="ninetyMobile"><span>$</span>95<span>.00</span></p></div>
          <p className="silettosMobile">Red Silettos</p>
          <div className="starty">
            <div className="aet">
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile"  src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            </div>
            <p className="ninetyoneMobile">(91)</p>
          </div>
          <button className="tocartMobile">
           <div><img className="bcartMobile" src={bcart} alt=""/></div>
            <p className="addtMobile">Add to Cart</p>
          </button>
        </div>
        <div className="cebaMobile">
          <img className="ricebagMobile" src= {beansbag} alt="" />
          <div className="popu">
          <p className="heelsMobile">Court Heels</p>
          <p className="ninetyMobile"><span>$</span>95<span>.00</span></p></div>
          <p className="silettosMobile">Red Silettos</p>
          <div className="starty">
            <div className="aet">
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            </div>
            <p className="ninetyoneMobile">(91)</p>
          </div>
          <button className="tocartMobile">
           <div><img className="bcartMobile" src={bcart} alt=""/></div>
            <p className="addtMobile">Add to Cart</p>
          </button>
        </div>
       </div>
       <div>
         <div className="cebaMobile">
          <img className="ricebagMobile" src= {garri} alt="" />
          <div className="popu">
          <p className="heelsMobile">Court Heels</p>
          <p className="ninetyMobile"><span>$</span>95<span>.00</span></p></div>
          <p className="silettosMobile">Red Silettos</p>
          <div className="starty">
            <div className="aet">
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            </div>
            <p className="ninetyoneMobile">(91)</p>
          </div>
          <button className="tocartMobile">
           <div><img className="bcartMobile" src={bcart} alt=""/></div>
            <p className="addtMobile">Add to Cart</p>
          </button>
        </div>
        <div className="eba">
          <img className="ricebagMobile" src= {ewedu} alt="" />
          <div className="popu">
          <p className="heelsMobile">Court Heels</p>
          <p className="ninetyMobile"><span>$</span>95<span>.00</span></p></div>
          <p className="silettosMobile">Red Silettos</p>
          <div className="starty">
            <div className="aet">
              <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            <img className="starMobile" src={star} alt="" />
            </div>
            <p className="ninetyoneMobile">(91)</p>
          </div>
          <button className="tocartMobile">
           <div><img className="bcartMobile" src={bcart} alt=""/></div>
            <p className="addtMobile">Add to Cart</p>
          </button>
        </div>
       </div>
      </div>
      <div className="mixed">
       <div className="livery">
         <p className="lagos">Free delivery on <br />    
          all Lagos Orders</p>
          <button className="has">
              <p>Shop now</p>
              <img className="rightw" src={right} alt="" />
            </button>
       </div>
       <img src={flower} alt="" />
      </div>
      <div className="mixedMobile">
       <div className="liveryMobile">
         <p className="lagosMobile">Free delivery on <br />    
          all Lagos Orders</p>
          <button className="hasMobile">
              <p>Shop now</p>
              <img className="rightwMobile" src={right} alt="" />
            </button>
       </div>
       <img src={flower} alt="" />
      </div>
      <div className="closing">
        <p className="wha">LIKE WHAT YOU SEE? </p>
        <p className="toget">Let’s work together</p>
         <p className="king">If you’re looking for a kick-ass product design <br /> agency, we’re here to help! </p>
         <div className="books">
          <div className="tter">
          <img src={facebook} alt="" />
          <img src={twitter} alt="" />
          <img src={instagram} alt="" />
          <img src={linkin} alt="" />
          </div>
          <p className="rayna">© 2023 Rayna. All rights reserved.</p>
          <img src={logo} alt="" />
         </div>
      </div>
       <div className="closingMobile">
        <p className="whaMobile">LIKE WHAT YOU SEE? </p>
        <p className="togetMobile">Let’s work together</p>
         <p className="kingMobile">If you’re looking for a kick-ass product design <br /> agency, we’re here to help! </p>
         <div className="books">
          <div className="tterMobile">
          <img className="cebook" src={facebook} alt="" />
          <img className="cebook" src={twitter} alt="" />
          <img className="cebook" src={instagram} alt="" />
          <img className="cebook" src={linkin} alt="" />
          </div>
          <p className="raynaMobile">© 2023 Rayna. All rights reserved.</p>
          {/* <img src={logo} alt="" /> */}
         </div>
      </div>
    </div>
  );
};

export default Navbar;