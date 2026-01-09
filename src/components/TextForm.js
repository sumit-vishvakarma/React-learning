import React, { useState } from 'react'

export default function TextForm(props) {
	
	const handleUpClick = () => {
		console.log("uppercase was clicked")
		setText('just clicked buddy')
	}
	const onChangeText = (event)=>{
		console.log("onchange running")
		setText(event.target.value)
	}
	const [text, setText] = useState('Enter text here');
  return (
    <div>
       <h2>{props.heading}</h2>
        <div className="mb-3">
        <textarea className="form-control" value = {text} onChange={onChangeText} id="myBox" rows="8"></textarea>
        </div>
				<button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>
    </div>
  )
}
