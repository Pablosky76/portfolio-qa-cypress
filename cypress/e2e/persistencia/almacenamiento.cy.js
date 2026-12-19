describe('Recuperación · almacenamiento limitado y datos antiguos', () => {

  it('DAT-01 · permite explorar si no se puede leer el almacenamiento', () => {
    cy.visit('/', { onBeforeLoad(ventana) {
      cy.stub(ventana.Storage.prototype, 'getItem').throws(new Error('Almacenamiento bloqueado'));
    } });
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('#music-enabled').uncheck();
    cy.get('#controls-confirm').click();
    cy.get('#map-action').click();
    cy.get('#map-dialog').should('be.visible');
  });

  it('DAT-02 · permite explorar cuando se agota la cuota de guardado', () => {
    cy.visit('/', { onBeforeLoad(ventana) {
      cy.stub(ventana.Storage.prototype, 'setItem').throws(new Error('Cuota agotada'));
    } });
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('#music-enabled').uncheck();
    cy.get('#motion-choice').select('reduced');
    cy.get('#save-game').check();
    cy.get('#storage-status').should('contain', 'no permite guardar');
    cy.get('#controls-confirm').click();
    cy.get('#marker').click();
    cy.get('body').should('have.class', 'inside');
    cy.get('#leave').click();
    cy.get('body').should('not.have.class', 'inside');
  });

  it('DAT-03 · descarta crónicas desconocidas y duplicadas de una visita', () => {
    cy.visit('/', { onBeforeLoad(ventana) {
      ventana.localStorage.setItem('pablo-save-enabled-v1', 'yes');
      ventana.localStorage.setItem('pablo-realm-visit-v1', JSON.stringify({ version: 1, x: 2.4, z: 9, discovered: ['about', 'about', 'desconocida'] }));
    } });
    cy.get('#entry-selection').should('be.visible').and('contain', '1 de 5 crónicas');
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('#music-enabled').uncheck();
    cy.get('#controls-confirm').click();
    cy.get('#chronicle-count').should('contain', '1 / 5');
  });

  it('DAT-04 · limita las coordenadas y el zoom de una visita fuera de rango', () => {
    cy.visit('/', { onBeforeLoad(ventana) {
      ventana.localStorage.setItem('pablo-save-enabled-v1', 'yes');
      ventana.localStorage.setItem('pablo-realm-visit-v1', JSON.stringify({ version: 1, x: 9999, z: -9999, radius: 9999 }));
    } });
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('#music-enabled').uncheck();
    cy.get('#controls-confirm').click();
    cy.window().should((ventana) => {
      const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      expect(visita.x).to.be.within(-23.3, 21.15);
      expect(visita.z).to.be.within(-21.8, 17.5);
      expect(visita.radius).to.eq(45);
      expect(visita.savedAt).to.be.a('number');
      // Incluye el radio a pie y la holgura, con el mismo épsilon del controlador.
      const margen = 0.36 + 0.002 - 1e-7;
      expect(visita.x).to.be.within(-23.3 + margen, 21.15 - margen);
      expect(visita.z).to.be.within(-21.8 + margen, 17.5 - margen);
    });
  });

  it('DAT-05 · ignora preferencias guardadas con una estructura incorrecta', () => {
    cy.visit('/', { onBeforeLoad(ventana) {
      ventana.localStorage.setItem('pablo-save-enabled-v1', 'yes');
      ventana.localStorage.setItem('pablo-realm-preferences', '["mobile", "full"]');
    } });
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('#motion-choice').should('have.value', 'system');
    cy.get('#quality-choice').should('have.value', 'detail');
    cy.get('#music-volume').should('have.value', '14');
  });
});

describe('Privacidad del distrito', () => {
  const keys = ['pablo-save-enabled-v1', 'pablo-realm-visit-v1', 'pablo-realm-preferences', 'pablo-inventory-item-v1'];
  const checkEmpty = () => cy.window().should(win => {
    for (const key of keys) expect(win.localStorage.getItem(key),key).to.eq(null);
  });

  it('PRV-01 · permite consultar las políticas y jugar sin persistencia', () => {
    cy.visit('/');
    cy.get('.legal-links a').should('have.length', 3);
    cy.get('.legal-links a[href$="#cookies"]').click();
    cy.get('#cookies').should('contain', 'Guardar en este navegador');
    cy.visit('/');
    cy.get('#entry-realm').click();
    cy.get('#save-game',{timeout:60000}).should('not.be.checked');
    cy.get('#music-enabled').uncheck();
    cy.get('#controls-confirm').click();
    cy.get('#theme-action').click();
    checkEmpty();
  });

  it('PRV-02 · borra solo los datos del juego y evita que reaparezcan', () => {
    cy.visit('/');
    cy.get('#entry-realm').click();
    cy.get('#save-game',{timeout:60000}).check();
    cy.get('#music-enabled').uncheck();
    cy.get('#controls-confirm').click();
    cy.get('#theme-action').click();
    cy.window().should(win => expect(win.localStorage.getItem(keys[1])).to.be.a('string'));
    cy.window().then(win => win.localStorage.setItem('ajeno','intacto'));
    cy.get('#controls-action').click();
    cy.get('#erase-options summary').click();
    cy.get('#erase-game').click();
    cy.get('#save-game').should('not.be.checked');
    cy.get('#controls-confirm').click();
    cy.get('#theme-action').click();
    checkEmpty();
    cy.window().should(win => expect(win.localStorage.getItem('ajeno')).to.eq('intacto'));
  });
});
