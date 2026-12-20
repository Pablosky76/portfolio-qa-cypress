import { comprobarControlesMoviles } from '../../support/controles-moviles';

describe('Pantallas · mundo en móvil y cambios de tamaño', () => {
  beforeEach(() => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('[data-layout="mobile"]').click();
    cy.get('#music-enabled').uncheck();
    cy.get('#quality-choice').select('fluid');
    cy.get('#motion-choice').select('reduced');
    cy.get('#controls-confirm').click();
    cy.get('#controls-dialog').should('not.be.visible');
  });

  it('MOV-01 · el canvas ocupa la ventana del móvil sin desbordarla', () => {
    cy.get('#scene').should(($canvas) => {
      const rect = $canvas[0].getBoundingClientRect();
      expect(rect.width).to.eq(390);
      expect(rect.height).to.eq(844);
    });
    cy.document().its('documentElement.scrollWidth').should('eq', 390);
    cy.get('#qa-world-link').should('be.visible').and('have.attr', 'href', 'proyecto.html');
    comprobarControlesMoviles();
    cy.screenshot('plaza-movil');
  });

  it('MOV-02 · el canvas se adapta al girar la pantalla', () => {
    cy.viewport(844, 390);
    cy.get('#scene').should(($canvas) => {
      const rect = $canvas[0].getBoundingClientRect();
      expect(rect.width).to.eq(844);
      expect(rect.height).to.eq(390);
    });
    comprobarControlesMoviles();
    cy.findByRole('button', { name: 'Montar', exact: true }).click();
    cy.get('#mount-action').should('have.attr', 'aria-pressed', 'true');
    cy.viewport(568, 320);
    comprobarControlesMoviles();
    cy.viewport(390, 844);
    comprobarControlesMoviles();
    cy.findByRole('button', { name: 'Desmontar' }).click();
    cy.get('#mount-action').should('have.attr', 'aria-pressed', 'false');
  });

  it('MOV-03 · volver a escritorio conserva el modo elegido', () => {
    cy.viewport(1440, 900);
    cy.get('body').should('have.attr', 'data-controls', 'mobile');
    comprobarControlesMoviles();
    cy.get('#scene').should(($canvas) => {
      expect($canvas[0].getBoundingClientRect().width).to.eq(1440);
    });
    cy.get('#marker, .room-marker, .npc-label, .district-label').should(($labels) => {
      const visible = [...$labels].filter(label => Cypress.dom.isVisible(label));
      expect(visible.some(label => label.id === 'marker')).to.be.true;
      for (const label of visible) {
        const {x, y, width, height} = label.getBoundingClientRect();
        const hit = label.ownerDocument.elementFromPoint(x + width / 2, y + height / 2);
        expect(label.contains(hit), label.textContent.trim()).to.be.true;
      }
    });
  });

  it('MOV-04 · los botones de cámara y montura son utilizables en móvil', () => {
    cy.findByRole('button', { name: 'Personaje' }).click();
    cy.get('body').should('have.class', 'portrait-mode');
    cy.findByRole('button', { name: 'Montar', exact: true }).click();
    cy.get('#mount-action').should('have.attr', 'aria-pressed', 'true');
    comprobarControlesMoviles();
    cy.findByRole('button', { name: 'Ciudad' }).click();
    cy.get('body').should('not.have.class', 'portrait-mode');
    cy.findByRole('button', { name: 'Saltar' }).click();
    cy.get('#status').should('contain', 'Salto del sable');
  });

  it('MOV-05 · el mapa permite elegir destino en móvil', () => {
    cy.findByRole('button', { name: 'Abrir mapa del reino' }).click();
    cy.get('#map-list').findByRole('button', { name: /Establos/ }).scrollIntoView().click();
    cy.get('#map-dialog').should('not.be.visible');
    cy.get('#status').should('contain', 'Establos');
  });

  it('MOV-06 · la ayuda se puede leer y cerrar en móvil', () => {
    cy.findByRole('button', { name: 'Ayuda' }).click();
    cy.findByRole('dialog', { name: 'Guía del viajero' })
      .find('.touch-guide').should('be.visible')
      .and('contain', 'joystick izquierdo')
      .and('contain', 'Salir sustituye a Montar')
      .invoke('text').should('match', /abajo a la derecha/i);
    cy.get('#help-dialog kbd').should('not.be.visible');
    cy.findByRole('button', { name: 'Cerrar ayuda' }).click();
    cy.get('#help-dialog').should('not.be.visible');
  });

  it('MOV-07 · los ajustes siguen disponibles en una pantalla estrecha', () => {
    cy.viewport(320, 568);
    comprobarControlesMoviles();
    cy.get('#controls-action').click();
    cy.findByRole('dialog', { name: 'Elige cómo explorar' })
      .findByRole('link', { name: 'Volver al inicio' }).should('have.attr', 'href', './');
    cy.findByLabelText('Movimiento ambiental').select('full');
    cy.get('#controls-confirm').scrollIntoView().click();
    cy.get('body').should('have.attr', 'data-motion', 'full');
    cy.get('#controls-dialog').should('not.be.visible');
  });

  it('MOV-08 · la puerta permite regresar a la plaza en móvil', () => {
    cy.get('#controls-action').click();
    cy.get('#save-game').should('not.be.checked').check();
    cy.get('#controls-confirm').scrollIntoView().click();
    cy.get('#controls-dialog').should('not.be.visible');
    cy.findByRole('button', { name: 'Entrar al castillo del Archivo' }).click();
    cy.get('body').should('have.class', 'inside');
    comprobarControlesMoviles({ interior: true });
    cy.findByRole('button', { name: 'Mochila' }).click();
    cy.get('#inventory-close').click();
    cy.get('#inventory-action').should('have.focus');
    cy.viewport(568, 320);
    comprobarControlesMoviles({ interior: true });
    cy.viewport(390, 844);
    comprobarControlesMoviles({ interior: true });
    cy.findByRole('button', { name: 'Salir a la plaza · Puerta del castillo' }).click();
    cy.get('body').should('not.have.class', 'inside');
    comprobarControlesMoviles();
    cy.findByRole('link', { name: 'Volver al inicio' }).should('be.visible').focus().realPress('Enter');
    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Pablo Gutiérrez Mata' }).should('be.visible');
    cy.findByRole('button', { name: 'Continuar partida' }).should('exist');
  });
});
