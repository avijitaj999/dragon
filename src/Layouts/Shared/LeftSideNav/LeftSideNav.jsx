import { useEffect, useState } from "react"
import { Link } from "react-router-dom";


const LeftSideNav = () => {

  const [categorys, setCatagoy] = useState([]);

  useEffect(() => {

    fetch("/categories.json")
      .then(res => res.json())
      .then(data => setCatagoy(data))
    .catch(err => console.error(err));
      

  }, []);
  return (
    <div className="space-y-10 mx-auto p-2">
    
      {
        categorys.map(category => (<Link to={`/category/${category.id}`} className="block" key={category.id}>{category.name}</Link>))
      }
    </div>
  )
}

export default LeftSideNav