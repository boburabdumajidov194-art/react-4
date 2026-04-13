import logo from '../assets/logo.svg'
import '../components/Header.css'

function Header(){
    return(
        <div className='ota'>
<img src={logo} alt="" />
<div className='ota1'>
    <p>Home</p>
    <p>Menu</p>
    <p>Services</p>
    <p>Offers</p>
</div>
<button>Contact</button>
        </div>
    )
}
export default Header