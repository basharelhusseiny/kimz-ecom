import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { getCategories } from "@/store/slices/categories/thunk";
import { Category } from "@/components/eCom";
import { Heading } from "@/components/ui";

const Categories = () => {
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector(
    (state) => state.categories
  );

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  if (loading === "pending") return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;
  return (
    <Container>
      <Heading>Categories</Heading>
      <Row>
        {categories?.map((category) => (
          <Col
            xs={6}
            sm={4}
            md={3}
            className="d-flex justify-content-center mb-5 mt-2"
            key={category.id}
          >
            <Category categoryData={category} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Categories;
