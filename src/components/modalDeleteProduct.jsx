import { useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";

function ModalDeleteProduct({ id, getProducts }) {
    const [show, setShow] = useState(false);
    const [product, setProduct] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    function handleDelete() {
        const products = JSON.parse(localStorage.getItem('products'));
        const newProducts = products.filter((prod) => prod.id !== id);
        localStorage.setItem('products', JSON.stringify(newProducts));
        handleClose();
        getProducts();
    }

    useEffect(() => {
        function getProductToDelete() {
            const products = JSON.parse(localStorage.getItem('products'));
            const productFound = products.find((prod) => prod.id === id);
            setProduct(productFound)
        }
        getProductToDelete()
    }, []);
    
    return (
        <>
            <Button variant="primary" onClick={handleShow}>
              B
            </Button>

            <Modal show={show} onHide={handleClose}>
              <Modal.Header closeButton>
                <Modal.Title>Borrar Producto: {product.name} </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                  <Button  onClick={handleDelete}>Si</Button>
                  <Button onClick={handleClose}>NO</Button>
              </Modal.Body>
            </Modal>
        </>
    )
}

export default ModalDeleteProduct