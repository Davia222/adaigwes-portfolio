"use client"

import { useState } from 'react'
import emailjs from "@emailjs/browser";

function Section4() {

    const [form, setForm] = useState({
        name:"",
        email:"",
        phone:"",
        message:""

    })

    const handleChange =(e:any)=>{
        setForm({...form, [e.target.name]: e.target.value })
    }

    

    const  handleSubmit = async (e:any)=>{
        
        e.preventDefault()

        emailjs.send(
          "service_jgh6ez7",
          "template_lh40q8y",
          form,{publicKey: 'HgOZnBmiJ0zy9KCXz'

          }).then(
          (res) => {
            alert("Message sent!");
            setForm({ name: "", email: "", phone: "", message: "" });
          },
          (err) => {
            console.error(err);
            alert("Failed to send message");
          }
        );
    }

    
    


  return (
   <>

   <form className='Section4' onSubmit={handleSubmit}>

    <h1 className='contactH1'>Contact</h1>

    <input type="text" name='name' className='nameContact' placeholder='Name' onChange={handleChange} value={form.name} />

    <input type="email" name='email' className='nameContact' placeholder='Email' onChange={handleChange} value={form.email} />

    <input type="text" name="phone" className='nameContact' placeholder='Phone' onChange={handleChange} value={form.phone} />

    <textarea name="message" placeholder='Message' id="messageId" onChange={handleChange} value={form.message}></textarea>

    <button className='contactBtn'>Submit</button>

   </form>
   </>
  )
}

export default Section4
