import '../components/Form.css'
import rasm from '../assets/rasm.svg'
function Form(){
    return(
        <div className='ada'>
            <div className='ada1'>

<h4>Our Story & Services</h4>
<h1>Our Culinary Journey <br /> And Services</h1>
<p>Rooted in passion, we curate unforgettable dining <br /> experiences and offer exceptional services, <br /> blending culinary artistry with warm hospitality.</p>
           <button>Explore</button>
            </div>
            <div>
                <img src={rasm} alt="" />
                <img src={rasm} alt="" />
                <br />
                <img src={rasm} alt="" />
                <img src={rasm} alt="" />
            </div>
        </div>
    )
}
export default Form