import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const LoaderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60vh;
`;

const Spinner = styled.div`
  margin: 0 auto;
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-left-color: #0d6efd;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  animation: ${spin} 1s linear infinite;
`;

const LoaderText = styled.p`
  margin-top: 16px;
  color: #555;
  font-family: "Inter", sans-serif;
  font-size: 1rem;
  text-align: center;
`;

export default function Loader() {
    return (
        <LoaderWrapper>
            <div>
                <Spinner />
                <LoaderText>Loading...</LoaderText>
            </div>
        </LoaderWrapper>
    );
}
