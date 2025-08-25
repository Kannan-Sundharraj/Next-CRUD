'use client';

import { useState, useEffect} from "react";
import { useRouter, useParams } from "next/navigation";
import styles from "./Edit.module.css"

export default function EditProduct () {
    const router = useRouter();
    const params = useParams();
    const {id} = params;

    const [form, setForm] = useState({
        name: '', phone: '', address: '', email: '', requestProductName: '', productDescription: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch(`/api/getquery/${id}`)
            const json = await res.json();
            if(json.success){
                setForm(json.data);
            }
        }
        fetchData();
    }, [id])

    const handlechange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch(`/api/getquery/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(form)
        });

        const result = await res.json();
        if (result.success){
            console.log("Updated Successfully");
            router.push("/requested");
        } else{
            console.log("Update Failed");
        }

    }
    return(
        <div>
            <h1>Edit Query</h1>
            <form onSubmit={handleSubmit} className={styles.form}>
                <input type="text" name="name" placeholder="Name" value={form.name} onChange={handlechange}/>
                <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handlechange}/>
                <input type="text" name="address" placeholder="Phone" value={form.address} onChange={handlechange}/>
                <input type="email" name="email" placeholder="Phone" value={form.email} onChange={handlechange}/>
                <input type="text"name="requestProductName" placeholder="Phone" value={form.requestProductName} onChange={handlechange}/>
                <input type="textarea" name="productDescription" placeholder="Phone" value={form.productDescription} onChange={handlechange}/>
                <button type="submit">Update</button>
            </form>

        </div>
    )
}