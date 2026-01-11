import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';

export default function NavBar(props) {
  return (
     <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">{props.title}</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">{props.abouttext}</Link>
              </li>
            </ul>
           <div className="d-flex">
            <div className='bg-primary rounded mx-2'  onClick={() => {props.toggleMode('primary','primary')}} style={{height: '30px', width: '30px', cursor: 'pointer'}}></div>
            <div className='bg-danger rounded mx-2'  onClick={() => {props.toggleMode('danger','danger')}} style={{height: '30px', width: '30px', cursor: 'pointer'}}></div>
            <div className='bg-success rounded mx-2'  onClick={() => {props.toggleMode('success','success')}} style={{height: '30px', width: '30px', cursor: 'pointer'}}></div>
            <div className='bg-warning rounded mx-2'  onClick={() => {props.toggleMode('warning','warning')}} style={{height: '30px', width: '30px', cursor: 'pointer'}}></div>
            <div className='bg-dark rounded mx-2'  onClick={() => {props.toggleMode('dark','dark')}} style={{height: '30px', width: '30px', cursor: 'pointer'}}></div>
            <div className='bg-light rounded mx-2'  onClick={() => {props.toggleMode('light','light')}} style={{height: '30px', width: '30px', cursor: 'pointer'}}></div>

           </div>
          </div>
        </div>
      </nav>
  )
}

NavBar.propTypes = {
  title: PropTypes.string.isRequired,
  abouttext: PropTypes.string.isRequired
};

//  default paramter as simple
// NavBar.defaultProps = {
//   title: 'example',
//   abouttext: 'example about use'
// };