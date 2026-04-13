import '../components/Div.css'
import oshpaz from '../assets/oshpaz.svg'
function Div(){
    return(
        <div className='divOta'>
<img src={oshpaz} alt="" />
<div className='divOna'>
    <h4>Testimonials</h4>
    <h1>What Our Customers <br /> Say About Us</h1>
    <p>“I had the pleasure of dining at Foodi last night, and <br /> I'm still raving about the experience! The attention to <br /> detail in presentation and service was impeccable”</p>
</div>
        </div>
    )
}
export default Div