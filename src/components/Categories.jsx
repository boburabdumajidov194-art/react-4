import '../components/Categories.css'

import rasm from '../assets/rasm.svg'
import rasm1 from '../assets/rasm1.svg'
import rasm2 from '../assets/rasm2.svg'
import rasm3 from '../assets/rasm3.svg'
function Categories(){
    return(
        <div>
<h4>CUSTOMER FAVORITES</h4>
<h1>Popular categories</h1>
<div className='rasmlar'>
<img className='rasm' src={rasm} alt="" />
<img className='rasm' src={rasm1} alt="" />
<img className='rasm' src={rasm2} alt="" />
<img className='rasm' src={rasm3} alt="" />
</div>
        </div>
    )
}
export default Categories