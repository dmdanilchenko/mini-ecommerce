import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../app/store";
import {fetchProducts} from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import {Grid, Title} from "../styles/GlobalStyles";
import Loader from "../components/Loader";

export default function Home() {
    const dispatch = useDispatch<AppDispatch>();
    const {items: products, status} = useSelector(
        (state: RootState) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (status === "loading") return <Loader />;
    if (status === "failed") return <p>Failed to load products 😢</p>;

    return (
        <div>
            <Title>Our Products</Title>
            <Grid>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </Grid>
        </div>
    );
}
