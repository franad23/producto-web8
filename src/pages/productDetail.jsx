import { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { useParams } from "react-router";

function ProductDetail() {
    const { prod } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        function getProduct() {
            const products = JSON.parse(localStorage.getItem('products'));
            const productFound = products.find((product) => product.id === prod);
            setProduct(productFound);
        }
        getProduct();
    }, []);

    return (
        <Card style={{ width: '18rem' }}>
          <Card.Body>
            <Card.Title>{product?.name}</Card.Title>
            <Card.Text>
              {product?.description}
              <span>{product?.price}</span>
              <span>STOCK: {product?.stock}</span>
            </Card.Text>
            <Button variant="primary" onClick={ () => navigate(`/product/${product.id}`)}>Comprar</Button>
          </Card.Body>
        </Card>
    )
} 

export default ProductDetail;