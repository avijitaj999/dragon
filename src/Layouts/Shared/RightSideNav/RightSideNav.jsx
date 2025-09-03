import photo1 from "../../../assets/class.png"
import photo2 from "../../../assets/playground.png"
import photo3 from "../../../assets/swimming.png"

const RightSideNav = () => {
  return (
    <div>
      <div className="my-4">
        <h3 className="text-2xl text mb-1">Login With</h3>
  <button className="btn btn-wide mb-2">Google</button>
 <button className="btn btn-wide">Github</button>
      </div>
      <div className="my-4">
        <h3 className="text-2xl text mb-1">Find Us On</h3>
  <button className="btn btn-wide">FaceBook</button>
 <button className="btn btn-wide">Twitter</button>
 <button className="btn btn-wide">Instagram</button>
      </div>
      <div>
        <h2>Q n </h2>
        <img src={photo1} alt="" />
        <img src={photo2} alt="" />
        <img src={photo3} alt="" />

      </div>
      
    
 
 
 
 
 
 
 
 
 
 
 
 </div>
  )
}

export default RightSideNav