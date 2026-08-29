import { useState } from 'react'
import { Container, Form, Button, Alert, Card } from 'react-bootstrap'
import axios from 'axios'

function AddProduct() {
  // one piece of state holding the whole form
  const [form, setForm] = useState({
    title: '',
    price: '',
    description: '',
    category: 'electronics',
  })

  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // one handler for every input, using the name attribute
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
      const response = await axios.post('https://fakestoreapi.com/products', {
        title: form.title,
        price: Number(form.price),
        description: form.description,
        category: form.category,
        image: 'https://fakestoreapi.com/img/placeholder.png',
      })

      setSuccess(`Product created with id ${response.data.id}.`)

      // clear the form so they can add another one
      setForm({ title: '', price: '', description: '', category: 'electronics' })
    } catch (err) {
      console.error(err)
      setError('Could not create the product. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Container>
      <Card className="p-4 shadow-sm">
        <h1 className="h3 mb-3">Add a Product</h1>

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
              placeholder="Wireless headphones"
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
              placeholder="49.99"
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
              placeholder="What is this product?"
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

          <Button type="submit" variant="success" disabled={saving}>
            {saving ? 'Saving...' : 'Create Product'}
          </Button>
        </Form>

        <p className="text-muted small mt-3 mb-0">
          FakeStoreAPI is a testing API. It will send back a new id, but the
          product will not show up in the product list.
        </p>
      </Card>
    </Container>
  )
}

export default AddProduct
