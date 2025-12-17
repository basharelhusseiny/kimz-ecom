import { Container } from "react-bootstrap";
import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError() as Response;
  const status = error.status;
  const statusText = error.statusText;

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h1 className="display-1">
        {status} {statusText}
      </h1>
      <p className="lead">The page you are looking for does not exist.</p>
      <Link to="/" replace className="btn btn-primary">
        Go to Home
      </Link>
    </Container>
  );
};

export default Error;
