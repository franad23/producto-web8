import { useEffect, useState } from "react";
import ModalProduct from "../components/modal";
import Button from 'react-bootstrap/Button';
import ModalDeleteProduct from "../components/modalDeleteProduct";

function AdminPage() {
    const [products, setProducts] = useState([]);

    function getProducts() {
        const products = JSON.parse(localStorage.getItem('products'));
        if (!products) {
            return;
        }
        setProducts(products);
    }

    useEffect(() => {
        getProducts();
    }, []);
    return (
        <>
            <ModalProduct
                buttonName='Crear producto'
                getProducts={getProducts}
            />
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripcion</th>
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.description}</td>
                                <td>{product.stock}</td>
                                <td>{product.price}</td>
                                <td>
                                    <ModalProduct
                                        buttonName='E'
                                        getProducts={getProducts}
                                        id={product.id}
                                    />
                                    <ModalDeleteProduct
                                        id={product.id}
                                        getProducts={getProducts}
                                    />
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export default AdminPage;
