import { Link } from "react-router-dom";


const NewsCard = ({news}) => {
    const {title,image_url, details, id} = news;
    console.log(id)
  return (
    <div className="card bg-base-100shadow-sm">
  <div className="card-body">
    <h2 className="card-title">{title} {id}</h2>


    {

        details.length > 200
        ? <p>{details.slice(0,200)} <Link
        to={`/news/${id}`}className="text-blue-500">Read More...</Link></p>
        : <p>{details}</p>
    }
   
  </div>
  <figure>
    <img
      src={image_url} />
  </figure>
</div>
  )
}

export default NewsCard
