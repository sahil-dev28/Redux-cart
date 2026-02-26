import ProductItem from "./ProductItem";
import classes from "./Products.module.css";

const Products = (props) => {
  const DUMMY_PRODUCTS = [
    {
      id: 11,
      title: "Colombo Bed",
      price: 6,
      description: "The Essence Mascara Lash Princess is a popular.",
    },
    {
      id: 12,
      title: "300 Touring",
      price: 10,
      description:
        "Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    },
    {
      id: 13,
      title: "Amazon Echo Plus",
      price: 8,
      description: "Apple AirPods Max Silver.",
    },
    {
      id: 14,
      title: "Smartphones",
      price: 15,
      description: "iPhone Galaxy +1.",
    },
  ];

  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        {DUMMY_PRODUCTS.map((product) => (
          <ProductItem
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            description={product.description}
          />
        ))}
      </ul>
    </section>
  );
};

export default Products;
