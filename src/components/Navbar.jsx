import React from 'react'

const Navbar = () => {
  return (
    <section className='header'>
        <div className="nav-left">
            <h2>Horizon Counts</h2>
        </div>

        <div className="nav-middle">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Coaches</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Contacts</a></li>
        </div>

        <div className="nav-right">
            <button>Book Now</button>
        </div>
    </section>
  )
}

export default Navbar
