import { Outlet } from "react-router-dom";
import { Container } from "react-bootstrap";
import styles from "@/layout/root/Layout.module.css";
import { Footer, Header } from "../components";

const RootLayout = () => {
  const { container, wrapper } = styles;
  return (
    <Container className={container}>
      <Header />
      <div className={wrapper}>
        <Outlet />
      </div>
      <Footer />
    </Container>
  );
};

export default RootLayout;
