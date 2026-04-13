import '../components/Footer.css'
import logo from '../assets/logo.svg'
function Footer(){
    return(
        <div className='oka'>
<div>
    <img src={logo} alt="" />
    <p>Savor the artistry where <br /> every dish is a culinary <br /> masterpiece</p>
</div>
<div>
    <p>useful links</p>
    <p>About us</p>
    <p>Events</p>
    <p>Blogs</p>
    <p>FAQ</p>
</div>
<div>
    <p>Main menu</p>
    <p>Home</p>
    <p>Offers</p>
    <p>Menus</p>
    <p>Reservation</p>
</div>
<div>
    <p>Contact us</p>
    <p>example@gmail.com</p>
    <p>+12 345 67 89</p>
    <p>Social Media</p>
</div>
        </div>
    )
}
export default Footer