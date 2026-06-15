import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "../styles/Navbar.css";

function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setExpanded(false);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`custom-navbar pt-2 ${scrolled ? "scrolled" : ""}`}
      expanded={expanded}
    >
      <Container fluid>
        <a href="#" className="brand-text navbar-brand">
          Tasha.
        </a>

        <Navbar.Toggle
          aria-controls="navbar-nav"
          className="toggle-btn"
          onClick={() => setExpanded(expanded ? false : true)}
        />

        <Navbar.Collapse id="navbar-nav" className="justify-content-end">
          <Nav className="nav-links">
            <Nav.Link href="#home" className="nav-item-text" onClick={handleNavClick}>
              Home
            </Nav.Link>
            <Nav.Link href="#featured" className="nav-item-text" onClick={handleNavClick}>
              Featured
            </Nav.Link>
            <Nav.Link href="#category" className="nav-item-text" onClick={handleNavClick}>
              Category
            </Nav.Link>
            <Nav.Link href="#about" className="nav-item-text" onClick={handleNavClick}>
              About
            </Nav.Link>
            <Nav.Link href="#support" className="nav-item-text" onClick={handleNavClick}>
              Support
            </Nav.Link>
            <Nav.Link href="#locations" className="nav-item-text" onClick={handleNavClick}>
              Locations
            </Nav.Link>
            <Nav.Link href="#contact" className="nav-item-text" onClick={handleNavClick}>
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
