import React, { useState } from 'react'

export default function TextForm(props) {
	
	const handleUpClick = () => {
		let newtext = text.toUpperCase();
		setText(newtext)
		props.showAlert('Converted to uppercase', 'success');
	}
	const onChangeText = (event)=>{
		setText(event.target.value)
	}

	const handleRevClick = () => {
		let newtext = text.split('').reverse().join('');
		setText(newtext)
	}

	const [text, setText] = useState('Enter text here');
  return (
		<>
    <div className='container' style={{ color: props.mode === 'dark' ? 'white' : 'grey' }}>
       <h2>{props.heading}</h2>
        <div className="mb-3">
        <textarea className="form-control" value = {text} onChange={onChangeText} style={{ backgroundColor: props.mode === 'dark' ? '#13466e' : 'white', color: props.mode === 'dark' ? 'white' : 'grey' }} id="myBox" rows="8"></textarea>
        </div>
				<button className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to Uppercase</button>
				<button className="btn btn-secondary mx-1 my-1" onClick={handleRevClick}>Make Reverse</button>
    </div>
		<div className="container my-2 style={{ color: props.mode === 'dark' ? 'white' : 'grey' }}">
      <h2>Your Text Summary</h2>
			<p>{text.split(" ").filter((element)=> { return element.length !== 0}).length} number of word {text.length} character</p>
		</div>
		</>
  )
}

