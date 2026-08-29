import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// A reusable card for one product. The Products page maps over the
// products array and renders one of these for each item.
function ProductCard({ product }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={product.image} alt={product.title} className="product-image" />

      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6">{product.title}</Card.Title>
        <Card.Text className="fw-bold text-success">${product.price}</Card.Text>

        {/* mt-auto pushes the button to the bottom so every card lines up */}
        <Button as={Link} to={`/products/${product.id}`} variant="primary" className="mt-auto">
          View Details
        </Button>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
