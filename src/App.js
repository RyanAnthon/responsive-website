import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Button, Card } from 'react-bootstrap';

function App() {
  return (
    <>
      <Navbar bg="primary" variant="dark">
        <Container>
          <Navbar.Brand href="#">My Website</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Card className="text-center shadow-sm">
          <Card.Body>
            <Card.Title>Responsive & Accessible Design</Card.Title>
            <Card.Text>
              This is an example of a responsive layout using React and Bootstrap,
              demonstrated by <strong>Ryan Anthon Sarmiento</strong>.
            </Card.Text>
            <Button variant="success" aria-label="Click to perform an action">
              Click Me!
            </Button>
          </Card.Body>
          <Card.Footer className="text-muted">
            Accessible Button & Clear Text
          </Card.Footer>
        </Card>
      </Container>
    </>
  );
}

export default App;
