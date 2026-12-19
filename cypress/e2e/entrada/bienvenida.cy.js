// https://docs.cypress.io/app/end-to-end-testing/writing-your-first-end-to-end-test
describe('Portada · información para selección', () => {
  it('ENT-02 · ofrece el CV y el contacto directamente sin cargar el juego', () => {
    cy.intercept('GET', '**/app.js').as('mundo');
    cy.visit('/');
    cy.get('#portfolio-contacto a[href="mailto:pablogmdev@proton.me"]').should('be.visible');
    cy.findByRole('link', { name: 'Descargar CV' }).should('be.visible')
      .and($link => expect($link).to.have.attr('download')).invoke('attr', 'href').then((href) => {
        cy.request({ url: href, encoding: 'binary' }).then(({ body, headers }) => {
          expect(headers['content-type']).to.include('application/pdf');
          expect(body.slice(0, 5)).to.eq('%PDF-');
        });
      });
    cy.findByRole('link', { name: 'Pruebas' }).should('be.visible')
      .and('have.attr', 'href', 'https://github.com/Pablosky76/portfolio-qa-cypress/tree/main/cypress/e2e');
    cy.findByRole('link', { name: 'Pipeline' }).should('be.visible')
      .and('have.attr', 'href', 'https://github.com/Pablosky76/portfolio-qa-cypress/actions/workflows/cypress.yml');
    cy.get('#welcome header a[href="https://github.com/Pablosky76"]').should('be.visible');
    cy.get('#welcome header a[href="https://www.linkedin.com/in/pablogutierrezmata"]').should('be.visible');
    cy.viewport(320, 568);
    cy.window().then(window => window.scrollTo(0, 0));
    cy.get('#welcome a[download], #entry-profile, .cover-role').should('have.length', 3)
      .each(link => {
        const rect = link[0].getBoundingClientRect();
        expect(rect.top).to.be.at.least(0);
        expect(rect.bottom).to.be.at.most(568);
      });
    cy.findByRole('link', { name: 'Ver caso de estudio' }).should(($link) => {
      expect($link[0].getBoundingClientRect().bottom).to.be.at.most(568);
    });
    cy.viewport(390, 664);
    cy.window().then(window => window.scrollTo(0, 0));
    cy.findByRole('link', { name: 'Ver caso de estudio' }).should(($link) => {
      expect($link[0].getBoundingClientRect().bottom).to.be.at.most(664);
    }).click();
    cy.findByRole('link', {name: 'Regresión de Cypress del 17/12/2026'})
      .should('have.attr', 'href', 'https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/50035400420');
    cy.get('.qa-metrics').should('contain', '134');
    cy.findByRole('link', {name: 'Ver incidencia MOV-08'}).click();
    cy.location('hash').should('eq', '#incidencia');
    cy.findByRole('link', {name: 'Ejecución del 24 de noviembre'})
      .should('have.attr', 'href', 'https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/45396114348');
    cy.get('@mundo.all').should('have.length', 0);
  });

  it('ENT-04 · abre los proyectos y el contacto mediante anclas de la portada', () => {
    cy.intercept('GET', '**/app.js').as('mundo');
    cy.visit('/');
    cy.get('a[href="#portfolio-proyectos"]').first().click();
    cy.location('hash').should('eq', '#portfolio-proyectos');
    cy.get('#portfolio-proyectos a[href="proyecto.html"]').first().should('be.visible');

    for (const fragment of ['footer-shop', 'familiaconecta', 'evidencias']) {
      cy.get(`#portfolio-proyectos a[href="proyecto.html#${fragment}"]`).should('be.visible');
    }
    cy.get('a[href="#portfolio-contacto"]').first().click();
    cy.location('hash').should('eq', '#portfolio-contacto');
    cy.get('#portfolio-contacto a[href="https://www.linkedin.com/in/pablogutierrezmata"]').should('have.attr', 'rel').and('include', 'noopener');

    cy.findByRole('link', { name: 'Experiencia', exact: true }).click();
    cy.location('hash').should('eq', '#experience');
    cy.get('#experience').should('contain', 'QA Automation Trainee');
    cy.get('@mundo.all').should('be.empty');
  });

  it('ENT-05 · sirve la identidad y la experiencia en el HTML inicial', () => {
    const leerHtml = ({ body }) => new DOMParser().parseFromString(body, 'text/html');

    cy.request('/').then(leerHtml).then(portada => {
      expect(portada.querySelector('h1')?.textContent).to.match(/Pablo\s+Gutiérrez Mata/);
      expect(portada.querySelector('#entry-profile')?.getAttribute('href')).to.match(/^perfil(?:\.html)?$/);
      expect(portada.querySelector('a[download]')?.getAttribute('href')).to.eq('cv-pablo-gutierrez-mata.pdf');
      return cy.request('/perfil');
    }).then(leerHtml).then(perfil => {
      expect(perfil.querySelector('#experience')?.textContent).to.include('QA Automation Trainee');
      expect(perfil.querySelector('#skills')?.textContent).to.include('Cypress');
      expect(perfil.querySelector('#contacto a[href="mailto:pablogmdev@proton.me"]')?.getAttribute('href')).to.eq('mailto:pablogmdev@proton.me');
    });
  });
});
