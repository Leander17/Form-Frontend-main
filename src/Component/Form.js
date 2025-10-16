import React, { useState } from 'react'
import axios from 'axios';
function Form() {
    const [FormData, setFormData] = useState({ name: "", email: "", phone: "", address: "", })

    const handleChange = (e) => {
        setFormData({ ...FormData, [e.target.name]: e.target.value })

    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log("form submitted", FormData)
        try {
            const response = await axios.post('http://localhost:8080/form', FormData);
            alert(response.data.message);
            setFormData({ name: '', email: '', phone: '', address: '' });
        } catch (error) {
            console.error("Error submitting form", error);
            alert("Failed to submit form");
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type='text' placeholder='enter a name' name='name' value={FormData.name} onChange={handleChange} /><br />
                <label>Email:</label>
                <input type='email' placeholder='enter a email' name='email' value={FormData.email} onChange={handleChange} /><br />
                <label>Phone:</label>
                <input type='number' placeholder='enter a number' name='phone' value={FormData.phone} onChange={handleChange} /><br />
                <label>Addredd:</label>
                <input type='text' placeholder='enter a address' name='address' value={FormData.address} onChange={handleChange} /><br />
                <button type='submit'>Register</button>
            </form>


        </div>
    )
}

export default Form
