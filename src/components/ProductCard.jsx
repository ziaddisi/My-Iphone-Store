import { Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Card component="article" sx={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <CardMedia component="img" image={product.image} alt={product.name} loading="lazy" sx={{ height: 250, objectFit: "contain", p: 2, bgcolor: "background.default" }} />
      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", textAlign: "center", gap: 1 }}>
        <Chip label={product.category || "Apple"} size="small" sx={{ alignSelf: "center" }} />
        <Typography variant="h6" component="h2">{product.name}</Typography>
        <Typography variant="h6" fontWeight={800}>${Number(product.price).toFixed(2)}</Typography>
        <Typography color="text.secondary">{product.rate ? `${product.rate} ⭐` : "Not rated"}</Typography>
        <Button component={Link} to={`/products/${product.id}`} variant="contained" sx={{ mt: "auto" }}>View Details</Button>
      </CardContent>
    </Card>
  );
}
export default ProductCard;
