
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
                        width="150px" // Aumentado tamaño del logo
                        height="auto"
                        className="d-inline-block align-top"
                        alt="Logo marca"
                    />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Inicio</Nav.Link>
                        <Nav.Link href="#link">Contacto</Nav.Link>
                        
                      
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNavbar;