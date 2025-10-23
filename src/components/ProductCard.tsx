import styled from "styled-components";
import {useDispatch} from "react-redux";
import {addToCart} from "../features/cart/cartSlice";
import {Link} from "react-router-dom";

interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
    description: string;
}

export default function ProductCard({product}: { product: Product }) {
    const dispatch = useDispatch();

    return (
        <Card>
            <Link to={`/product/${product.id}`}>
                <Image src={product.image} alt={product.title}/>
            </Link>
            <Info>
                <Title>{product.title}</Title>
                <Price>${product.price.toFixed(2)}</Price>
                <Button onClick={() => dispatch(addToCart({...product, quantity: 1}))}>
                    Add to Cart
                </Button>
            </Info>
        </Card>
    );
}

// 🌟 Styled Components

const Card = styled.div`
    display: flex;
    flex-flow: column;
    align-items: stretch;
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    }
`;

const Image = styled.img`
    width: 100%;
    height: 220px;
    object-fit: contain;
    background-color: #f8f9fa;
    padding: 1rem;
`;

const Info = styled.div`
    height: 100%;
    padding: 1rem 1.2rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
`;

const Title = styled.h3`
    font-size: 1rem;
    font-weight: 500;
    color: #333;
    overflow: hidden;
`;

const Price = styled.p`
    font-weight: 600;
    color: #0d6efd;
`;

const Button = styled.button`
    background-color: #0d6efd;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 0.5rem 1.2rem;
    font-weight: 500;
    transition: background 0.2s ease;
    margin-top: auto;

    &:hover {
        background-color: #0b5ed7;
    }
`;
