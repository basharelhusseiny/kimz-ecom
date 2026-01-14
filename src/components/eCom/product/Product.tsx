import { Button, Spinner } from "react-bootstrap";
import styles from "./product.module.css";
import type { TProduct } from "@/types/product";
import { useAppDispatch } from "@/hooks/redux";
import { addToCart } from "@/store/slices/cart/cartSlice";
import React, { useEffect, useState } from "react";

interface IProps {
  productData: TProduct;
  quantity: number;
}

const Product = ({ productData, quantity }: IProps) => {
  console.log("fire");
  const dispatch = useAppDispatch();
  const [isBtnDisabled, setIsBtnDisabled] = useState(false);
  const { product, productImg } = styles;

  const currentQuantity = productData.max - quantity;
  const messageOfQuantity = currentQuantity > 0 ? true : false;

  useEffect(() => {
    if (!isBtnDisabled) return;

    setIsBtnDisabled(true);
    const debounce = setTimeout(() => {
      setIsBtnDisabled(false);
    }, 500);

    return () => clearTimeout(debounce);
  }, [isBtnDisabled]);

  const addToCartHandler = () => {
    dispatch(addToCart(productData.id));
    setIsBtnDisabled(true);
  };

  return (
    <div className={product}>
      <div className={productImg}>
        <img src={productData.img} alt={productData.title} />
      </div>
      <h2>{productData.title}</h2>
      <h3>{productData.price.toFixed(2)} EGP</h3>
      <h3>
        {messageOfQuantity
          ? `You can add ${currentQuantity}`
          : "You reach to the limit"}
      </h3>
      <Button
        style={{ color: "white" }}
        onClick={addToCartHandler}
        disabled={isBtnDisabled || !messageOfQuantity}
      >
        {isBtnDisabled ? <Spinner size="sm" /> : "Add to cart"}
      </Button>
    </div>
  );
};

export default React.memo(Product);
