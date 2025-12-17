import styles from "@/features/cart/Cart.module.css";
import CartIcon from "@/assets/svg/cart.svg?react";
import { useAppSelector } from "@/hooks/redux";
import { getCartTotalQuantity } from "@/store/slices/cart/selector";

const HeaderCart = () => {
  const { headerCartContainer, headerCartQuantity } = styles;
  const totalQuantity = useAppSelector(getCartTotalQuantity);

  return (
    <div className={headerCartContainer}>
      <CartIcon title="Cart icon" />
      <div className={headerCartQuantity}>{totalQuantity}</div>
    </div>
  );
};

export default HeaderCart;
