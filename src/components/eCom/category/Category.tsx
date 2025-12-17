import { Link } from "react-router-dom";
import styles from "./category.module.css";
import type { TCategory } from "@/types/category";

interface IProps {
  categoryData: TCategory;
}

const Category = ({ categoryData }: IProps) => {
  const { category, categoryImg, categoryTitle } = styles;

  return (
    <div className={category}>
      <Link
        to={`/products/${categoryData.prefix}`}
        className="text-decoration-none text-dark text-capitalize  "
      >
        <div className={categoryImg}>
          <img src={categoryData.img} alt="" />
        </div>
        <h4 className={categoryTitle}>{categoryData.title}</h4>
      </Link>
    </div>
  );
};

export default Category;
