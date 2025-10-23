import styled, { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html {
        scroll-behavior: smooth;
    }

    body {
        font-family: 'Poppins', sans-serif;
        background-color: #f9fafc;
        color: #222;
        line-height: 1.5;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    ul {
        list-style: none;
    }

    button {
        cursor: pointer;
        border: none;
        outline: none;
        font-family: inherit;
    }

    img {
        display: block;
        max-width: 100%;
    }

    .container {
        max-width: 1200px;
        width: 100%;
        margin: 0 auto;
        padding: 0 1.5rem;
        
    }
    
    h1, h2, h3, h4, h5 {
        color: #0d6efd;
        font-weight: 600;
    }
`;

export default GlobalStyles;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`;

export const Title = styled.h1`
    text-align: center;
    margin-bottom: 2rem;
    margin-top: 2rem;
    color: #0d6efd;
    font-weight: 600;
`;
