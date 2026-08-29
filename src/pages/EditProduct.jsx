import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Form, Button, Alert, Card, Spinner } from 'react-bootstrap'
import axios from 'axios'

function EditProduct() {
  const { id } = useParams()

  const [form, setForm] = useState({
    title: '',
    price: '',
    description: '',
    category: 'electronics',
  })

  const [loading, setLoading] = useState(true)
  const [found, setFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  // fetch the product first so the form starts out filled in
  useEffect(() => {
    async function getProduct() {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
        const product = response.data

        // same empty-body problem as the details page
        if (!product || !product.id) {
          setError('Sorry, we could not find a product with that id.')
        } else {
          setForm({
            title: product.title,
            price: product.price,
            description: product.description,
            category: product.category,
          })
          setFound(true)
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

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setSuccess('')
    setError('')

    try {
      await axios.put(`https://fakestoreapi.com/products/${id}`, {
        title: form.title,
        price: Number(form.price),
        description: form.description,
        category: form.category,
      })

      setSuccess('Product updated successfully.')
    } catch (err) {
      console.error(err)
      setError('Could not update the product. Please try again.')
    } finally {
      setSaving(false)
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

  // if the product does not exist, show the error instead of an empty form
  if (!found) {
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
      <Card className="p-4 shadow-sm">
        <h1 className="h3 mb-3">Edit Product</h1>

        {success && <Alert variant="success">{success}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              min="0"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Category</Form.Label>
            <Form.Select name="category" value={form.category} onChange={handleChange}>
              <option value="electronics">electronics</option>
              <option value="jewelery">jewelery</option>
              <option value="men's clothing">men's clothing</option>
              <option value="women's clothing">women's clothing</option>
            </Form.Select>
          </Form.Group>

          <div className="d-flex gap-2">
            <Button type="submit" variant="success" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>

            <Button as={Link} to={`/products/${id}`} variant="secondary">
              Cancel
            </Button>
          </div>
        </Form>

        <p className="text-muted small mt-3 mb-0">
          The API will report this as a success, but the change will not stick
          because FakeStoreAPI is only for testing.
        </p>
      </Card>
    </Container>
  )
}

export default EditProduct
