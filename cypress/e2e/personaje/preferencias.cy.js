import { comprobarControlesMoviles } from '../../support/controles-moviles';

// Tanda 1 · Cypress: acciones y resultados observables.
// https://docs.cypress.io/api/commands/trigger
describe('Ajustes · controles, movimiento y sonido', () => {
  // Antes de cada test, entramos al reino con la música desactivada.
  beforeEach(() => {
    cy.visit('/');
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('[data-layout="pc"]').click();
    cy.get('#music-enabled').uncheck();
    cy.get('#quality-choice').select('fluid');
    cy.get('#motion-choice').select('reduced');
    cy.get('#controls-confirm').click();
    cy.get('#controls-dialog').should('not.be.visible');
    cy.get('#realm-shell').should('be.visible');
  });


  it('AJU-01 · vuelve de controles móviles a PC', () => {
    cy.get('#controls-action').click();
    cy.get('[data-layout="mobile"]').click();
    cy.get('#controls-confirm').click();
    cy.get('body').should('have.attr', 'data-controls', 'mobile');
    comprobarControlesMoviles();
    cy.get('#controls-action').click();
    cy.get('[data-layout="pc"]').click();
    cy.get('#controls-confirm').click();
    cy.get('body').should('have.attr', 'data-controls', 'pc');
    cy.get('#touch-pad').should('not.be.visible');
    cy.get('#jump-action kbd').should('be.visible').and('have.text', 'Espacio');
    cy.findByRole('button', { name: 'Ver personaje' }).should('be.visible');
  });

  it('AJU-02 · activa el movimiento ambiental completo', () => {
    cy.get('#controls-action').click();
    cy.get('#motion-choice').select('full');
    cy.get('body').should('have.attr', 'data-motion', 'full');
    cy.get('#controls-confirm').click();
    cy.get('#controls-action').click();
    cy.get('#motion-choice').should('have.value', 'full');
  });

  it('AJU-03 · reduce el movimiento ambiental tras activarlo', () => {
    cy.get('#controls-action').click();
    cy.get('#motion-choice').select('full');
    cy.get('body').should('have.attr', 'data-motion', 'full');
    cy.get('#motion-choice').select('reduced');
    cy.get('body').should('have.attr', 'data-motion', 'reduced');
  });

  it('AJU-04 · ajusta el volumen y actualiza su porcentaje', () => {
    cy.get('#controls-action').click();
    cy.get('#music-volume').invoke('val', '5').trigger('input');
    cy.get('#volume-value').should('have.text', '5 %');
    cy.get('#controls-confirm').click();
    cy.get('#controls-action').click();
    cy.get('#music-volume').should('have.value', '5');
  });

  it('AJU-05 · la música desactivada deja el audio en pausa', () => {
    cy.get('#sound').should('have.attr', 'aria-pressed', 'false');
    cy.get('#realm-score').should(($audio) => {
      expect($audio[0].paused).to.eq(true);
    });
    cy.get('#controls-action').click();
    cy.get('#music-enabled').should('not.be.checked');
    cy.get('#controls-confirm').click();
    // Entrada nativa: comprobamos reproducción de la canción CC0 alojada en el portfolio.
    cy.get('#sound').realClick();
    cy.get('#realm-score').should(($audio) => {
      expect($audio[0].paused).to.eq(false);
      expect($audio[0].currentSrc).to.match(/\/audio\/fantasy-orchestral-theme\.mp3$/);
      // El volumen lo gestiona GainNode; el elemento no debe atenuarlo otra vez.
      expect($audio[0].volume).to.eq(1);
      expect($audio[0].currentTime).to.be.greaterThan(0);
      expect($audio[0].error).to.eq(null);
    });
    cy.get('#sound').should('have.attr', 'aria-pressed', 'true').realClick();
    cy.get('#realm-score').should(($audio) => {
      expect($audio[0].paused).to.eq(true);
    });
    cy.get('#sound').should('have.attr', 'aria-pressed', 'false');
    // Un volumen guardado en cero también se puede activar con una pulsación.
    cy.get('#controls-action').click();
    cy.get('#music-enabled').check();
    cy.get('#music-volume').invoke('val', '0').trigger('input');
    cy.get('#controls-confirm').click();
    cy.get('#sound').should('have.attr', 'aria-pressed', 'false').realClick();
    cy.get('#sound').should('have.attr', 'aria-pressed', 'true');
    cy.get('#realm-score').should(($audio) => {
      expect($audio[0].paused).to.eq(false);
    });
  });

  it('AJU-06 · Rendimiento reduce el lienzo frente a Calidad sin cambiar la vista', () => {
    cy.get('#scene').then(([canvas]) => {
      const area = canvas.width * canvas.height;
      const bounds = canvas.getBoundingClientRect();
      expect(area).to.be.greaterThan(0);
      cy.get('#controls-action').click();
      cy.get('#quality-choice option').should('have.length', 2);
      cy.get('#quality-choice').select('detail');
      cy.get('#controls-confirm').click();
      cy.get('#quality-action').should('contain', 'Calidad');
      cy.get('#scene').should(([updated]) => {
        expect(area).to.be.at.most(updated.width * updated.height * .65);
        expect(updated.getBoundingClientRect().width).to.be.closeTo(bounds.width, 1);
        expect(updated.getBoundingClientRect().height).to.be.closeTo(bounds.height, 1);
      });
    });
  });

  it('AJU-07 · conserva el modo Calidad al reabrir ajustes', () => {
    cy.get('#controls-action').click();
    cy.get('#quality-choice').select('detail');
    cy.get('#controls-confirm').click();
    cy.get('#controls-action').click();
    cy.get('#quality-choice').should('have.value', 'detail');
    cy.get('#quality-status').invoke('text').should('match', /[1-9]\d* × [1-9]\d* px/);
  });

  it('AJU-08 · el acceso rápido alterna Rendimiento y Calidad en ambos sentidos', () => {
    cy.get('#quality-action').should('contain', 'Rendimiento').click();
    cy.get('#quality-action').should('contain', 'Calidad').and('have.attr', 'aria-pressed', 'false');
    cy.get('#controls-action').click();
    cy.get('#quality-choice').should('have.value', 'detail');
    cy.get('#controls-confirm').click();
    cy.get('#quality-action').click();
    cy.get('#quality-action').should('contain', 'Rendimiento').and('have.attr', 'aria-pressed', 'true');
    cy.get('#controls-action').click();
    cy.get('#quality-choice').should('have.value', 'fluid');
  });
});
