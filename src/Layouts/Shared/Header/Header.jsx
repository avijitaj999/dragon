
import logo from "../../../assets/logo.png"
import moment from 'moment';
const Header = () => {
  return (
    <div className="text-center justify-center ">
  <div className="mx-auto">
    <img src={logo} alt="" className="mx-auto block p-2" />
  </div>
    <p>
      Journalism Without Fear or Favour
    </p>
    <p className="text-2xl">{moment().format('dddd, MMMM D, YYYY')}</p>
    </div>
  )
}

export default Header
