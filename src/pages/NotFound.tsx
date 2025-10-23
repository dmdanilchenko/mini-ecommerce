import { Link } from "react-router-dom";
import styled from "styled-components";

export default function NotFound() {
    return (
        <Wrapper>
            <h1>404</h1>
            <p>Oops! Page not found</p>
            <HomeLink to="/">Go back home</HomeLink>
        </Wrapper>
    );
}

const Wrapper = styled.div`
  text-align: center;
  margin-top: 2rem;
  color: #333;

  h1 {
    font-size: 5rem;
    color: #0d6efd;
  }

  p {
    margin-bottom: 1rem;
  }
`;

const HomeLink = styled(Link)`
    display: inline-block;
    background-color: #0d6efd;
    color: white;
    padding: 0.6rem 1.2rem;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 500;

    &:hover {
        background-color: #0b5ed7;
    }
`;
