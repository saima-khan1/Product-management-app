import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

interface ProductItems {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  images: string[];
}
interface ProductResponse {
  products: ProductItems[];
  total: number;
  skip: number;
  limit: number;
}
const ProductItems = () => {
  const [products, setProducts] = useState<ProductItems[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("failed ");
        }

        const data: ProductResponse = await response.json();
        setProducts(data.products);
        console.log(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "something went wrong",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  return (
    <Box>
      {loading && <Typography>{loading}</Typography>}
      {error && <Typography>{error}</Typography>}
      <Box>
        {products.map((product) => (
          <Box>
            {product.id}-{product.title}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ProductItems;
