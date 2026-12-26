import { CiHeart } from 'react-icons/ci'
import Fav from "../(page)/Fav"
function Heart() {
  return (
   <div className="drawer drawer-end">
  <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
  <div className="drawer-content">
    <label htmlFor="my-drawer-5" className=" w-5 h-5    "><CiHeart className='text-6xl  text-[#FFFFFF] bg-[#80B500] rounded-3xl p-4' /></label>
  </div>
  <div className="drawer-side">
    <label htmlFor="my-drawer-5" aria-label="close sidebar" className="drawer-overlay"></label>
    <ul className="menu bg-base-200 min-h-full w-80 p-4">
   <Fav/>
    </ul>
  </div>
</div>
  )
}

export default Heart