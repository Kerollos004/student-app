import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import "./inputs.css"
import "./students.css"
import user from "../../assets/user.png"
export default function Inputs() {
    const [dents , setStudents] = useState([])
    const [person, setPerson] = useState({
        personName: "" ,
        age: "",
        email: "",
        password: "",
        student: false,
        teacher: false,
        year: "",
        image:""
    })
    const [alert , setAlert] = useState(false)
    const [detailsBtn , setDetailsBtn] = useState(false)

    useEffect(() => {
        
        if (dents.length > 0) {
            localStorage.setItem("users", JSON.stringify(dents))
            setDetailsBtn(true)
        }
    }, [dents])
        useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("users")) || []
        if (storedUser) {
            setStudents(storedUser)
        }
    }, [])
    const studentsHtml = dents.map((tend, index) =>
            <div key={index} className="person  ">
            <img src={tend.image?tend.image:user} alt="" />
            <h4> {tend.personName} </h4>
            <h4> {( tend.teacher?"teacher":"student" )} </h4>
            </div>
    )
    function handleCheckInputs() {
        if (
            person.personName === "" ||
            person.email === "" ||
            person.password === "" ||
            person.year === ""  ) {
        setAlert(true)
        return false
        }
        return true
    }
    return (
        < div className='container'>
        <div className='app'>
            <h3>applecation</h3>
            <form action="">
                <input value={person.personName} onChange={(e)=>{setPerson({...person , personName : e.target.value })}} type="text" placeholder='name' />
                <input value={person.age} onChange={(e)=>{setPerson({...person , age : e.target.value })}} type="text" placeholder='age' />
                <input value={person.email} onChange={(e)=>{setPerson({...person , email : e.target.value })}} type="text" placeholder='email' />
                <input value={person.password} onChange={(e)=>{setPerson({...person , password : e.target.value })}} type="password" placeholder='password' />
                <div className="radios">
                <div className="radio">
                    <label > student </label>
                        <input  checked={person.student}
                            onChange={() => {
                        setPerson({...person  ,  teacher:false , student:true})
                    }} type="radio" />
                </div>
                <div  className="radio">
                        <label > teacher </label>
                        <input checked={person.teacher}
                        onChange={() => {
                        setPerson({...person , teacher:true , student:false })
                    }} type="radio" />
                </div>
                </div>
                <select onChange={(e)=>{setPerson({...person , year:e.target.value})}} id="">
                    <option value="">choose year</option>
                    <option  value="first">first</option>
                    <option  value="second">second</option>
                    <option  value="third">third</option>
                    <option  value="fourth">fourth</option>
                </select>
                    <input onChange={(e) => { 
                            const file = e.target.files[0];
                        if (file) {
                            const reader = new FileReader();
                            console.log(reader)
                            reader.onloadend = () => {
                            setPerson({ ...person, image: reader.result }); // Base64 بدل blob
                            };
                            reader.readAsDataURL(file);
                        }
                    }}
                    type = "file" className = 'file' />
                <button type='submit' onClick={(e) => {
                    e.preventDefault()
                    const isValid = handleCheckInputs()
                    if (isValid){
                        setStudents([...dents, person])
                        setPerson({
                            personName: "",
                            age: "",
                            email: "",
                            password: "",
                            student: false,
                            teacher: false,
                            year: "  ",
                            image:"",
                        })
                        }
                    
                    
                }}>submit</button>
            </form>
            </div>
            <div className="tends">
                <h3>users list</h3>
                {studentsHtml}
                <Link to={"/users"} className={detailsBtn?'dit-btn active':'dit-btn'}>view details</Link>
            </div>
            <div className={alert?"alert active":"alert"}>
                <h3>please fill these inputs</h3>
                <a href="#" onClick={(e) => {
                    e.preventDefault()
                    setAlert(false)
                }}>ok</a>
            </div>
        </div>
    )
}



