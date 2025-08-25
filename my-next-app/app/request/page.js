"use client";
import Link from "next/link";
import styles from "./Form.module.css"
import { useState } from "react";


export default function Form () {
    const [form, setForm] = useState({
        name: '', phone: '', address: '', email: '', requestProductName: '', productDescription: ''
    })

    const handleChange = (e) =>{
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const res = await fetch("/api/upload", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const result = await res.json();
            alert(result.message);
            setForm({name: '', phone: '', address: '', email: '', requestProductName: '', productDescription: '' });

        } catch(error){
            console.error("Submission error", error)
        }
        

    }
    return(
        <div>
            <Link href="/"><button className={styles.homeBtn}>Home</button></Link>
            <Link href="/requested"><button className={styles.reqBtn}>Requested Products</button></Link>
            <h1 className={styles.requestText}>Please fill the form with your product request</h1>

            <form className={styles.form} onSubmit={handleSubmit}>
                {["name", "phone", "address", "email", "requestProductName", "productDescription"].map((data) => 
                <input key={data}
                        name={data}
                        value={form[data]}
                        onChange={handleChange}
                        placeholder={data.charAt(0).toUpperCase() + data.slice(1)}
                    />)}
                <button type="submit">Submit</button>
            </form>
        </div>

    )
}