
import React from 'react';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap'; // Agregué NavDropdown que faltaba para que funcione
import logo from '../logodm.png'; // 1. Importamos la imagen del logo (logodm.png)

// Renombramos la función a "MyNavbar" (o cualquier otro nombre) para que no choque con "Navbar" de bootstrap
function MyNavbar() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                {/* 2. Aquí cambiamos el texto por la imagen */}
                <Navbar.Brand href="#home">
                    <img
                        src={logo}
                        width="225px" // Aumentado tamaño del logo
                        height="auto"
                        className="d-inline-block align-top"
                        alt="Logo marca"
                    />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#link">Link</Nav.Link>
                        <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Another action
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action/3.4">
                                Separated link
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNavbar;