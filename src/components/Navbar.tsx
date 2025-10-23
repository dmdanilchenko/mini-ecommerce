import {Link} from "react-router-dom";
import styled from "styled-components";
import {useSelector} from "react-redux";
import type {RootState} from "../app/store";
import {ShoppingCart} from "lucide-react";

const Header = styled.header`
    background-color: #0d6efd;
`;

const Nav = styled.nav`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
    color: white;
`;

const Logo = styled(Link)`
    font-size: 1.5rem;
    font-weight: 600;
    color: white;
    text-decoration: none;
`;

const NavLinks = styled.div`
    display: flex;
    align-items: center;
    gap: 1.5rem;

    a {
        color: white;
        font-weight: 500;
        text-decoration: none;
        position: relative;

        &:hover {
            text-decoration: underline;
        }
    }
`;

const CartCount = styled.span`
    position: absolute;
    top: -8px;
    right: -16px;
    background: #ff4757;
    color: white;
    font-size: 0.75rem;
    border-radius: 50%;
    padding: 2px 6px;
    height: 22px;
    width: 22px;
    display: flex;
    align-items: center;
    justify-content: center;

`;

export default function Navbar() {
    const cartCount = useSelector((state: RootState) =>
        state.cart.items.reduce((acc, item) => acc + item.quantity, 0)
    );

    return (
        <Header>
            <div className={'container'}>
                <Nav>
                    <Logo to="/">E-commerce</Logo>
                    <NavLinks>
                        <Link to="/">Home</Link>
                        <Link to="/cart">
                            <ShoppingCart size={20}/>
                            {cartCount > 0 && <CartCount>{cartCount}</CartCount>}
                        </Link>
                    </NavLinks>
                </Nav>
            </div>
        </Header>
    );
}
