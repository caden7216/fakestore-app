import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Container, Row, Col, Button, Badge, Spinner, Alert, Modal } from 'react-bootstrap'
import axios from 'axios'

function ProductDetails() {
  // useParams pulls the :id out of the URL
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`)

        // FakeStoreAPI sends back an empty body with a 200 status when the id
        // does not exist, so catch will not run. I have to check myself.
        if (!response.data || !response.data.id) {
          setError('Sorry, we could not find a product with that id.')
        } else {
          setProduct(response.data)
        }
      } catch (err) {
        console.error(err)
        setError('Could not load this product.')
      } finally {
        setLoading(false)
      }
    }

    getProduct()
  }, [id])

  // DELETE request, then send the user back to the product list
  async function handleDelete() {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`)
      setShowModal(false)
      navigate('/products')
    } catch (err) {
      console.error(err)
      setError('Could not delete this product.')
      setShowModal(false)
    }
  }

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading product...</p>
      </Container>
    )
  }

  if (error) {
    return (
      <Container>
        <Alert variant="danger">{error}</Alert>
        <Button as={Link} to="/products" variant="secondary">
          Back to Products
        </Button>
      </Container>
    )
  }

  return (
    <Container>
      <Row>
        <Col md={5} className="text-center mb-4">
          <img src={product.image} alt={product.title} className="img-fluid details-image" />
        </Col>

        <Col md={7}>
          <Badge bg="secondary" className="mb-2">
            {product.category}
          </Badge>

          <h1 className="h3">{product.title}</h1>
          <p className="h4 text-success">${product.price}</p>
          <p>{product.description}</p>

          {addedToCart && (
            <Alert variant="success">Added to your cart!</Alert>
          )}

          <div className="d-flex flex-wrap gap-2 mt-3">
            <Button variant="success" onClick={() => setAddedToCart(true)}>
              Add to Cart
            </Button>

            <Button as={Link} to={`/edit-product/${product.id}`} variant="warning">
              Edit
            </Button>

            {/* opens the confirmation modal instead of deleting right away */}
            <Button variant="danger" onClick={() => setShowModal(true)}>
              Delete
            </Button>

            <Button as={Link} to="/products" variant="secondary">
              Back
            </Button>
          </div>
        </Col>
      </Row>

      {/* Confirmation modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>Are you sure you want to delete "{product.title}"?</p>
          <p className="text-muted small mb-0">
            FakeStoreAPI will say this worked, but the product will still be
            there next time because it is a mock API.
          </p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Yes, Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default ProductDetails
