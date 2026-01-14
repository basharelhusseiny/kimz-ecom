import { Product } from "@/components/eCom";
import { Heading } from "@/components/ui";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { getProducts } from "@/store/slices/products/thunk";
import type { TProduct } from "@/types/product";
import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";

const Products = () => {
  const { prefix } = useParams();
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((state) => state.products);
  const cartItems = useAppSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(getProducts(prefix as string));
  }, [dispatch, prefix]);

  if (loading === "pending") return <h1>Loading...</h1>;

  return (
    <Container>
      <Heading>
        <span style={{ textTransform: "capitalize" }}>{prefix}</span> Products
      </Heading>
      <Row>
        {products?.map((product: TProduct) => {
          const quantity = cartItems[product.id] || 0;
          return (
            <Col
              xs={6}
              md={3}
              className="d-flex justify-content-center mb-5 mt-2"
              key={product.id}
            >
              <Product productData={product} quantity={quantity} />
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default Products;
