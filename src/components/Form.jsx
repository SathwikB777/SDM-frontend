
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [products, setproducts] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)

            console.log(res)
            alert("Data added")

            setData({
                pname: '',
                pprice: 0,
                pimage: ''
            })

            fetchData()

        } catch (error) {
            console.log(error)
            alert("Data not saved")
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            setproducts(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif"
        }}>

            <h1 style={{
                textAlign: "center",
                color: "#1e293b",
                fontSize: "32px",
                marginBottom: "30px"
            }}>
                Product Management
            </h1>

            {/* Form Section */}
            <div style={{
                maxWidth: "450px",
                margin: "0 auto 50px",
                padding: "30px",
                backgroundColor: "#ffffff",
                borderRadius: "15px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.12)"
            }}>

                <h2 style={{
                    textAlign: "center",
                    color: "#334155",
                    marginBottom: "25px"
                }}>
                    Add New Product
                </h2>

                <label style={labelStyle}>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Price</label>
                <input
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Image URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <button
                    onClick={handleSubmit}
                    style={{
                        width: "100%",
                        padding: "13px",
                        marginTop: "15px",
                        background: "linear-gradient(135deg, #2563eb, #4f46e5)",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        transition: "0.3s"
                    }}
                >
                    + Add Product
                </button>

            </div>

            {/* Products Section */}
            <h2 style={{
                textAlign: "center",
                color: "#1e293b",
                marginBottom: "30px"
            }}>
                Available Products ({products.length})
            </h2>

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "30px",
                maxWidth: "1200px",
                margin: "auto"
            }}>

                {products.map((prod, idx) => (
                    <div key={prod._id || idx} style={{
                        backgroundColor: "white",
                        padding: "12px",
                        borderRadius: "12px",
                        boxShadow: "0 5px 18px rgba(0,0,0,0.1)",
                        transition: "0.3s"
                    }}>
                        <Card
                            image={prod.pimage}
                            name={prod.pname}
                            price={prod.pprice}
                            pid={prod._id}
                        />
                    </div>
                ))}

            </div>

        </div>
    )
}

// Inline styles
const labelStyle = {
    display: "block",
    marginBottom: "8px",
    color: "#334155",
    fontWeight: "600",
    fontSize: "14px"
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f8fafc"
}
