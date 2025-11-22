import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetails.css';

function ProductDetails({ addToCart }) {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => setProduct(data))
            .catch((err) => {
                console.error(err);
                setError('Product not found.');
            })
            .finally(() => setLoading(false));
    }, [id]);

     const handleAddToCart = () => {
        addToCart(product);
        setSuccessMessage('✅ Product added successfully!');
        setTimeout(() => setSuccessMessage(''), 3000); // Clear message after 3 seconds
    };

    if (loading) return <p>Loading...</p>;
    if (error || !product) return <p className="error-message">{error || 'Product not found.'}</p>;

    return (
        <div className="product-details">
            <img src={product.image} alt={product.title} />
            <div className="product-info">
                <h2>{product.title}</h2>
                <p className="price">${product.price}</p>
                <p>{product.description}</p>
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                    Add to Cart
                </button>
                 {successMessage && <p className="success-message">{successMessage}</p>}
            </div>
        </div>
    );
}

export default ProductDetails;
