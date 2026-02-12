import React from 'react'
import img from "../../assets/user.png"
import { useNavigate } from 'react-router'
import "./users.css"
export default function Users() {
    const savedUsers = JSON.parse(localStorage.getItem("users"))
    const usersHtml = savedUsers.map((user, index) => {
        return (
            <div className="user" key={index}>
                <img src={user.image ? user.image : img} alt="" />
                <h3> name: {user.personName} </h3>
                <h3> age: {user.age} years </h3>
                <h3> email: {user.email} </h3>
                <h3> year: {user.year} </h3>
                <h3> status: {( user.teacher?"teacher":"student" )} </h3>
            </div>
        )
    })
    const navigate = useNavigate()
    return (
        <div className='users'>
            {usersHtml}
            <a href="#" onClick={(e) => {
                e.preventDefault()
                navigate("/")
            }}>back to home</a>
        </div>
    )
}
