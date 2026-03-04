import { nanoid } from 'nanoid';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function ModalProduct({buttonName, getProducts, id }) {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [productToEdit, setProductToEdit ] = useState({});

  function handleCreateEditProduct(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  let currentProducts = JSON.parse(localStorage.getItem('products')) || [];

  if (id) {
    const editProducts = currentProducts.map((product) => {
      if (product.id === id) {
        return {
          ...product,
          ...data
        };
      }
      return product;
    });

    localStorage.setItem('products', JSON.stringify(editProducts));

  } else {
    data.id = nanoid().slice(0, 7);
    currentProducts.push(data);
    localStorage.setItem('products', JSON.stringify(currentProducts));
  }

  form.reset();
  getProducts();
  handleClose();
}

  function editProduct (idToEdit) {
    const products = JSON.parse(localStorage.getItem('products'));
    const productFound = products.find((product) => product.id === idToEdit);
    setProductToEdit(productFound);
  }

  useEffect(() => {
    if (id) {
      editProduct(id);
    }
  }, [id])
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        {buttonName}
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{ id ? "Editar" : "Crear"} producto {id ? `:${productToEdit.name}` : ""}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <form onSubmit={(e) => handleCreateEditProduct(e)}>
                <label >Nombre:</label>
                <input type="text" name='name' defaultValue={productToEdit?.name} required/>
                <label >Descripcion</label>
                <input type="text" name='description' defaultValue={productToEdit?.description} required/>
                <label>Stock</label>
                <input type="number" defaultValue={productToEdit?.stock} required name='stock'/>
                <label>Precio</label> 
                <input type="number" required name='price' defaultValue={productToEdit?.price}/>
                <button>{ id ? "Editar" : "Crear"} Producto</button>
            </form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ModalProduct;