import React from 'react'
import {Link} from "react-router-dom" 
import "./Nav.css"

const Nav = () => {
     

  return (
    <div id="links">
        <Link to="/">Create</Link>
        <Link to="/Read">Read</Link>
        {/* <Link to="/Sort">Sort</Link> */}
        {/* <Link to="/Update">Update</Link> */}
    </div>
  )
}

export default Nav