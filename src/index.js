import React, { useState } from "react"
import ReactDOM from "react-dom/client"
import "./index.css"
import { log } from "console"

function App(){
    
    const [inputName, setInputName] = useState("")
    const [inputEmail, setInputEmail] = useState("")

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    function handleName(value){
        setInputName(value)
        console.log(value);
        
    }

    function handleEmail(value){
        setInputEmail(value)
        console.log(value);
        
    }

    function handleSubmit(){
        setName(inputName)
        setEmail(inputEmail)

        setInputName("")
        setInputEmail("")
    }

    return <div className="container">
       <Form 
        handleEmail={handleEmail} 
        handleName={handleName}
        inputName={inputName}
        inputEmail={inputEmail}
        onSubmit={handleSubmit}
        />
        <Result name={name} email={email} />
    </div>
}

function Form({ handleEmail, handleName, inputName, inputEmail, onSubmit }){
  
    function handleSubmit(e){
        e.preventDefault()
        onSubmit()
    }

    return <form onSubmit={handleSubmit}>
        <div className="titleContainer"><h2>Form Submitter</h2></div>

        <input 
            value={inputName}
            placeholder="Enter your name..."
            onChange={(e) => handleName(e.target.value)}
        />

        <input 
            value={inputEmail}
            placeholder="Enter your email..."   
            onChange={(e) => handleEmail(e.target.value)}
        />

        <button type="submit">Submit</button>
    </form>
}

function Result({email, name}){
    return <div className="resultContainer">
        <p>Your name is: <span className="nameResult">{name}</span></p>
        <p>Your email is: <span className="emailResult">{email}</span></p>
    </div>
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);