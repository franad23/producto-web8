import { useEffect, useState } from "react"
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router";

function HomePage() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        function getProducts() {
            const products = JSON.parse(localStorage.getItem('products'));
            if (products) {
                setProducts(products);
                return
            }
        }
        getProducts();
    }, []);

    return (
            products.length === 0 ? 
            <p>No hay productos</p> :
            (
                products.map((product) => (
                    <Card style={{ width: '18rem' }}>
                      <Card.Body>
                        <Card.Title>{product.name}</Card.Title>
                        <Card.Text>
                          {product.description}
                          <span>{product.price}</span>
                        </Card.Text>
                        <Button variant="primary" onClick={ () => navigate(`/product/${product.id}`)}>Comprar</Button>
                      </Card.Body>
                    </Card>
                ))
            )
    )
}

export default HomePage