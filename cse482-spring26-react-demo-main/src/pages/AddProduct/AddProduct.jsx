import React, { useState } from 'react';
import axios from "axios";

const AddProduct = () => {
    const [form, setForm] = useState({
        name: "",
        description: "",
        image: "",
        quantity: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:5000/api/products", form);
        alert("Product has been successfully added!");
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className='w-50 m-3'>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Product Name</label>
                    <input onChange={handleChange} name='name' type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                </div>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Product Description</label>
                    <input onChange={handleChange} name='description' type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                </div>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Product Image</label>
                    <input onChange={handleChange} name='image' type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                </div>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Product Quantity</label>
                    <input onChange={handleChange} name='quantity' type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                </div>
                <button type="submit" class="btn btn-primary">Add Product</button>
            </form>
        </div>
    );
};

export default AddProduct;