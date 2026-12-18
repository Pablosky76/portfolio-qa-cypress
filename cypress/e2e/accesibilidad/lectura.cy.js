describe('Lectura · pantallas estrechas y controles', () => {
  it('LEC-01 · el perfil cabe en una pantalla de 320 píxeles', () => {
    cy.viewport(320, 780);
    cy.visit('/perfil.html');
    cy.get('h1').should('contain', 'Pablo');
    cy.document().then(doc => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
    });
  });

  it('LEC-02 · la ficha del proyecto cabe en 390 píxeles y en 320 con ampliación de texto al 200 %', () => {
    cy.viewport(390, 780);
    cy.visit('/proyecto.html');
    cy.findByRole('heading', { level: 1, name: 'El Archivo de la Alianza' }).should('be.visible');
    cy.get('#pipeline a[href$="/.github/workflows/cypress.yml"]').should('be.visible');
    cy.get('#footer-shop').should('contain', 'TC015');
    cy.get('#familiaconecta').should('contain', 'SOL-04');
    cy.get('#evidencias img').should('have.length', 3).each(image => {
      cy.wrap(image).scrollIntoView().should('be.visible').should(el => {
        expect(el[0].naturalWidth).to.be.greaterThan(0);
        expect(el[0].alt).not.to.be.empty;
        expect(el[0].closest('a').href).to.eq(el[0].src);
      });
    });
    cy.scrollTo('top');
    cy.injectAxe();
    cy.checkA11y();
    cy.document().then(doc => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
    });
    cy.viewport(320, 780);
    cy.document().then(doc => {
      doc.documentElement.style.fontSize = '200%';
    });
    cy.document().should(doc => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
    });
  });

  it('LEC-03 · la mochila se abre en móvil sin desbordamiento y ofrece un cierre amplio', () => {
    cy.viewport(390, 780);
    cy.visit('/');
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('[data-layout="mobile"]').click();
    cy.get('#music-enabled').uncheck();
    cy.get('#controls-confirm').click();
    cy.get('#inventory-action').click();
    cy.get('#inventory-grid button[data-item="quality"]').should('have.attr', 'aria-pressed', 'true');
    cy.get('#inventory-detail').should('contain', '128 escenarios')
      .and('contain', '134 casos aprobados en Chrome el 17/12/2026');
    cy.get('#inventory-dialog').should('be.visible').then($dialog => {
      expect($dialog[0].scrollWidth).to.be.at.most($dialog[0].clientWidth);
    });
    cy.get('#inventory-close').then($button => {
      const rect = $button[0].getBoundingClientRect();
      expect(rect.width).to.be.at.least(44);
      expect(rect.height).to.be.at.least(44);
    });
    cy.get('#inventory-close').click();
    cy.get('#inventory-action').should('have.focus');
  });
});
