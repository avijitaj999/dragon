import { useLoaderData } from "react-router-dom"
import Header from  "../../Layouts/Shared/Header/Header"
import LeftSideNav from "../../Layouts/Shared/LeftSideNav/LeftSideNav"
import Navbar from  "../../Layouts/Shared/Navbar/Navbar"
import RightSideNav from "../../Layouts/Shared/RightSideNav/RightSideNav"
import BreakingNews from "../BrakingNews/BreakingNews"
import NewsCard from "./NewsCard"
const Home = () => {
  const news =  useLoaderData();
  console.log(news)
  return (
    <div>
     <Header></Header>
      <Navbar></Navbar>
      <BreakingNews></BreakingNews>


<div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

  <div className="lg:col-span-1 text-center  border">
    <LeftSideNav />
  </div>


  <div className="lg:col-span-2 border">
    <h2 className="text-xl font-bold">News coming Soon</h2>
{
  news.map(item => (
    <NewsCard
      key={item.id}
      news={item} // pass the item as 'news' prop
    />
  ))
}
  </div>


  <div className=" border  justify-center text-accent p-2 lg:col-span-1">
    <RightSideNav />
  </div>
</div>
    </div>
  )
}

export default Home