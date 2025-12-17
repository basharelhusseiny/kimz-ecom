import { Button } from "react-bootstrap";
import styles from "./product.module.css";
import type { TProduct } from "@/types/product";
import { useAppDispatch } from "@/hooks/redux";
import { addToCart } from "@/store/slices/cart/cartSlice";

interface IProps {
  productData: TProduct;
}

const Product = ({ productData }: IProps) => {
  const dispatch = useAppDispatch();
  const { product, productImg } = styles;

  const addToCartHandler = () => {
    dispatch(addToCart(productData.id));
  };

  return (
    <div className={product}>
      <div className={productImg}>
        <img src={productData.img} alt={productData.title} />
      </div>
      <h2>{productData.title}</h2>
      <h3>{productData.price}</h3>
      <Button style={{ color: "white" }} onClick={addToCartHandler}>
        Add to cart
      </Button>
    </div>
  );
};

export default Product;
