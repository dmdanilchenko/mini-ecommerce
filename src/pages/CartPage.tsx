import {useSelector, useDispatch} from "react-redux";
import type {RootState} from "../app/store";
import {removeFromCart, clearCart} from "../features/cart/cartSlice";
import styled from "styled-components";
import {Link} from "react-router-dom";
import {Title} from "../styles/GlobalStyles";

export default function CartPage() {
    const dispatch = useDispatch();
    const items = useSelector((state: RootState) => state.cart.items);

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (items.length === 0)
        return <Title>Your cart is empty</Title>;

    return (
        <Wrapper>
            <Title>Your Cart</Title>
            <List>
                {items.map((item) => (
                    <Item key={item.id}>
                        <Link to={`/product/${item.id}`}>
                            <img src={item.image} alt={item.title}/>
                        </Link>
                        <div>
                            <h4>{item.title}</h4>
                            <p>${item.price.toFixed(2)}</p>
                            <p>Quantity: {item.quantity}</p>
                            <RemoveBtn onClick={() => dispatch(removeFromCart({id: item.id}))}>
                                Remove
                            </RemoveBtn>
                        </div>
                    </Item>
                ))}
            </List>

            <Total>Total: ${total.toFixed(2)}</Total>
            <ClearBtn onClick={() => dispatch(clearCart())}>Clear Cart</ClearBtn>
        </Wrapper>
    );
}

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const Item = styled.div`
    display: flex;
    gap: 1rem;
    background: white;
    padding: 1rem;
    border-radius: 8px;
    align-items: center;

    img {
        width: 80px;
        height: 80px;
        object-fit: contain;
        background: #f8f9fa;
        border-radius: 8px;
    }

    h4 {
        font-size: 1rem;
        margin-bottom: 0.3rem;
    }
`;

const RemoveBtn = styled.button`
    background-color: #ff4757;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 0.3rem 0.8rem;
    font-size: 0.9rem;
    margin-top: 0.5rem;

    &:hover {
        background-color: #e63946;
    }
`;

const ClearBtn = styled.button`
    background-color: #6c757d;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 0.6rem 1.2rem;
    align-self: flex-end;
    font-weight: 500;

    &:hover {
        background-color: #5a6268;
    }
`;

const Total = styled.h3`
    text-align: right;
    color: #0d6efd;
`;
