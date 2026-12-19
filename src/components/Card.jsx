
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const stl = {
        backgroundColor: '#ffffff',
        color: '#1e293b',
        width: '250px',
        minHeight: '340px',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
        border: '1px solid #e2e8f0',
        textAlign: 'center',
        padding: '15px',
        boxSizing: 'border-box',
        transition: '0.3s'
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={stl}>

            {/* Product Image */}
            <div style={{
                width: '100%',
                height: '180px',
                backgroundColor: '#f1f5f9',
                borderRadius: '10px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden'
            }}>
                <img
                    src={image}
                    alt={name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        padding: '10px',
                        boxSizing: 'border-box'
                    }}
                />
            </div>

            {/* Product Name */}
            <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                margin: '15px 0 8px',
                color: '#1e293b'
            }}>
                {name}
            </h3>

            {/* Product Price */}
            <h4 style={{
                color: '#16a34a',
                fontSize: '20px',
                margin: '10px 0 18px',
                fontWeight: 'bold'
            }}>
                ${price}
            </h4>

            {/* Delete Button */}
            <button
                onClick={() => handleDelete(pid)}
                style={{
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    padding: '11px 25px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    width: '100%',
                    transition: '0.3s'
                }}
            >
                Delete Product
            </button>

        </div>
    )
}
