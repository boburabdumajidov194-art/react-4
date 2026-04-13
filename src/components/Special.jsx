import '../components/Special.css'
import rasm from '../assets/rasm.svg'
import rasm1 from '../assets/rasm1.svg'
import rasm2 from '../assets/rasm2.svg'
function Special(){
    return(
        <div>
<h4>SPECIAL DISHES</h4>
<h1>Standout Dishes <br /> From Our Menu</h1>
<div>
    <img className='foto'  src={rasm} alt="" />
    <img className='foto' src={rasm1} alt="" />
    <img className='foto'  src={rasm2} alt="" />
</div>
        </div>
    )
}
export default Special