"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Products() {
    const [products, setProducts] = useState([]);
    const router = useRouter();
    
    useEffect(() => {

        const fetchProducts = async () => {
            const res = await fetch("/api/upload");
            const data = await res.json()
            setProducts(data.data);
        }

        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure want to delete the requested product?")) return;
        const res = await fetch(`/api/getquery/${id}`, { method: "DELETE" });
    }
    return(
        <div>
            <h1>Requested Products</h1>
            {products.length === 0 && <p>No products requested.</p>}
                <div className="product">
                    {products.map((request) => (
                        <div className="product-card" key={request._id}>
                            <p>Name: {request.name}</p>
                            <p>Phone: {request.phone}</p>
                            <p>Address: {request.address}</p>
                            <p>Email: {request.email}</p>
                            <p>Requested Product name: {request.requestProductName}</p>
                            <p>Product Description: {request.productDescription}</p>
                            <button style={{marginRight: "25px"}} onClick={() => router.push(`/edit/${request._id}`)}>Edit</button>
                            <button onClick={() => handleDelete(request._id)}>Delete</button>
                        </div>
                    ))}
                </div>
        </div>
        
    )
}