import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import styled from "styled-components";
import {useDispatch} from "react-redux";
import {addToCart} from "../features/cart/cartSlice";
import Loader from "../components/Loader";

interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
    description: string;
    category: string;
}

export default function ProductDetails() {
    const {id} = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchProduct() {
            try {
                const res = await fetch(`https://fakestoreapi.com/products/${id}`);
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                console.error("Failed to load product", err);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    if (loading) return <Loader/>;
    if (!product) return <p>Product not found.</p>;

    return (
        <Wrapper>
            <Image src={product.image} alt={product.title}/>
            <Info>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <Category>{product.category}</Category>
                <Price>${product.price.toFixed(2)}</Price>
                <Button onClick={() => dispatch(addToCart({...product, quantity: 1}))}>Add to Cart</Button>
            </Info>
        </Wrapper>
    );
}

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    margin-top: 2rem;

    @media (min-width: 768px) {
        flex-direction: row;
        align-items: flex-start;
    }
`;

const Image = styled.img`
    width: 300px;
    height: 300px;
    object-fit: contain;
    background: #f8f9fa;
    border-radius: 8px;
    padding: 1rem;
`;

const Info = styled.div`
    max-width: 800px;
`;

const Category = styled.p`
    color: #6c757d;
    font-size: 0.9rem;
    margin: 0.5rem 0;
`;

const Price = styled.p`
    font-size: 1.3rem;
    font-weight: 600;
    color: #0d6efd;
    margin: 1rem 0;
`;

const Button = styled.button`
    background-color: #0d6efd;
    color: white;
    padding: 0.6rem 1.4rem;
    border: none;
    border-radius: 8px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.3s ease;

    &:hover {
        background-color: #0b5ed7;
    }
`;
