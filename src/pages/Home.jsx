import ProductList from "../components/ProductList";
import CategoryFilter from "../components/CategoryFilter";

const Home = () => {
    return (
        <div>
            <CategoryFilter />
            <ProductList />
        </div>
    );
};

export default Home;