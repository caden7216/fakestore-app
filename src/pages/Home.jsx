import { Container, Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <Container>
      <Card className="text-center p-5 shadow-sm">
        <Card.Body>
          <h1>Welcome to FakeStore</h1>

          <p className="text-muted mt-3">
            A practice e-commerce front end built with React, React Router, and
            Axios. All of the products come from FakeStoreAPI.
          </p>

          <Button as={Link} to="/products" variant="primary" size="lg" className="mt-3">
            Browse Products
          </Button>

          <p className="text-muted small mt-4 mb-0">
            Heads up: FakeStoreAPI is a mock API. Adding, editing, and deleting
            products all return a success response, but nothing is actually
            saved. The data resets on the next fetch.
          </p>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Home
