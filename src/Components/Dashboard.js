
import NavBar from './NavBar'
import {useState,useEffect} from 'react'

const Dashboard = () => {
  const activeUser = JSON.parse(localStorage.getItem("activeUser")) || { name: "Guest" }
   
  let [dashcat,setdashcat] = useState(0)
  let [totalStock,settotalStock] =useState(0) 
  let [outofStock,setoutofStock] = useState(0)
   let [lowStock,setlowStock] = useState(0)
    let [highestSalepro,sethighestSalePro] = useState(0)
    
    useEffect(()=>{
      let allcat = JSON.parse(localStorage.getItem("categories"))||[]
      setdashcat(allcat.length)
      console.log(allcat.length)

      let dashpro = JSON.parse(localStorage.getItem("products"))||[]
      let stock = dashpro.reduce((acc,p)=>
        acc+ Number(p.quantity||0),0)
      settotalStock(stock)

      let lstock = JSON.parse(localStorage.getItem("products"))||[]
      let lwstock = lstock.filter(p => Number(p.quantity)>0 &&(p.quantity)<= 5).length
      setlowStock(lwstock)
    })

    let hsp = JSON.parse(localStorage.getItem("products"))||[]


  return (
    <div className='dash-main'>
      <NavBar/>
      
      <div className="dash-name">
        <h3 style={{color:'white'}}>Welcome {activeUser.name.toUpperCase()}</h3>
      </div>
      <div className="dash-cards">
        <div className="dash-all-cards t-p">
          <h3>No Of Categories</h3>
          <h4>{dashcat}</h4>
        </div>
        <div className="dash-all-cards t-s">
           <h3> Total Stock</h3>
           <h4>{totalStock}</h4>
        </div>
        {/* <div className="dash-all-cards p-t" >
           <h2> Product today</h2>
        </div> */}

      </div>
       <div className="dash-cards second">
        <div className="dash-all-cards o-s">
           <h3>Out of Stock Products</h3>
           <h4>none</h4>
        </div>
        <div className="dash-all-cards h-p">
           <h3> Highest sale  Products</h3>
           <h4>none</h4>

        </div>
        <div className="dash-all-cards l-p" >
           <h3> Low stock Products</h3>
           <h4>{lowStock}</h4>
        </div>

      </div>



    </div>
  )
}

export default Dashboard
