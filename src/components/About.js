import React from 'react'

export default function About(props) {

 let myStyle = {
  color : props.mode === 'dark'? 'white':'black',
  backgroundColor : props.mode === 'dark'? '#5a5d60ff': 'white'
 }

  


  return (
    <div className="container" style={myStyle}>
      <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        About Textutils
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
        <strong>TextUtils</strong>  TextUtils is a simple and powerful text utility web application built to help users analyze and transform text quickly and efficiently. It provides essential tools such as converting text to uppercase or lowercase, removing extra spaces, copying text, and counting words and characters.

This app is especially useful for students, developers, writers, and professionals who work with text on a daily basis. TextUtils is designed with a clean user interface, fast performance, and support for light and dark modes to ensure a comfortable user experience.

Our goal is to make text manipulation easy, fast, and accessible for everyone.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        Technologies Used
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
    The TextUtils application is built using modern and reliable web technologies to ensure speed, responsiveness, and a smooth user experience.

HTML5
Used to structure the web application and organize content in a clean and semantic way.

Bootstrap
Provides responsive design, pre-built components, and styling to create a visually appealing and mobile-friendly user interface.

ReactJS
A powerful JavaScript library used to build dynamic and reusable UI components, manage application state efficiently, and deliver fast performance.
      </div>
    </div>
  </div>
</div>

    </div>
  )
}



