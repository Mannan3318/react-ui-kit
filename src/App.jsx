import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";
import "./App.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <main className="app">
      <header className="header">
        <span className="tag">REACT COMPONENT LIBRARY</span>
        <h1>React UI Kit</h1>
        <p>A collection of modern, reusable React components.</p>
      </header>

      <section className="section">
        <span className="section-number">01</span>
        <h2>Button Components</h2>
        <p>Reusable buttons with multiple variants and sizes.</p>

        <h3>Variants</h3>

        <div className="button-group">
          <Button onClick={() => setMessage("Primary clicked")}>
            Primary
          </Button>

          <Button
            variant="secondary"
            onClick={() => setMessage("Secondary clicked")}
          >
            Secondary
          </Button>

          <Button
            variant="danger"
            onClick={() => setMessage("Danger clicked")}
          >
            Danger
          </Button>

          <Button
            variant="outline"
            onClick={() => setMessage("Outline clicked")}
          >
            Outline
          </Button>
        </div>

        <h3>Sizes</h3>

        <div className="button-group">
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
          <Button disabled>Disabled</Button>
        </div>

        {message && <p className="message">{message}</p>}
      </section>

      <section className="section">
        <span className="section-number">02</span>
        <h2>Card Components</h2>
        <p>Flexible cards with customizable content.</p>

        <div className="card-grid">
          <Card
            icon="⚡"
            title="Performance"
            description="Lightweight and efficient React components."
          >
            <Button
              size="small"
              onClick={() => setIsModalOpen(true)}
            >
              Explore
            </Button>
          </Card>

          <Card
            icon="🎨"
            title="Modern Design"
            description="Clean, responsive and consistent interfaces."
          >
            <Button
              variant="outline"
              size="small"
              onClick={() => setIsModalOpen(true)}
            >
              Learn More
            </Button>
          </Card>

          <Card
            icon="🧩"
            title="Reusability"
            description="Build components once and use them anywhere."
          >
            <Button
              variant="secondary"
              size="small"
              onClick={() => setIsModalOpen(true)}
            >
              View Details
            </Button>
          </Card>
        </div>
      </section>

      <section className="section">
        <span className="section-number">03</span>
        <h2>Modal Component</h2>
        <p>An interactive dialog with customizable content.</p>

        <Button onClick={() => setIsModalOpen(true)}>
          Launch Modal
        </Button>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Reusable Modal"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>

            <Button
              onClick={() => {
                setIsModalOpen(false);
                setMessage("Action confirmed successfully!");
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p>
          This modal is built using React props, state and hooks.
          Its title, content and action buttons can be customized
          and reused across different applications.
        </p>
      </Modal>

      <footer className="footer">
        Built with React & Vite | Mannan Mehirchandani
      </footer>
    </main>
  );
}

export default App;