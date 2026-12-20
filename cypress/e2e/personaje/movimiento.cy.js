function arrastrarJoystick() {
  cy.get('#joystick-pad').realMouseDown({ position: 'center' });
  cy.get('#joystick-pad').then(([pad]) => {
    const radio = pad.getBoundingClientRect().width / 2;
    cy.wrap(pad).realMouseMove(0, -radio * .6, { position: 'center', keepMouseDownButton: 'left' });
  });
}

describe('Movimiento · entradas y parada segura', () => {
  // Antes de cada test, entramos al reino con la música desactivada.
  beforeEach(() => {
    cy.visit('/');
    cy.get('#entry-realm').click();
    cy.get('#controls-dialog', { timeout: 60000 }).should('be.visible');
    cy.get('[data-layout="pc"]').click();
    cy.get('#music-enabled').uncheck();
    cy.get('#quality-choice').select('fluid');
    cy.get('#motion-choice').select('reduced');
    cy.get('#save-game').check();
    cy.get('#controls-confirm').click();
    cy.get('#controls-dialog').should('not.be.visible');
    cy.get('#realm-shell').should('be.visible');
  });


  it('INP-01 · las flechas también desplazan al personaje', () => {
    cy.window().should((ventana) => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.eq(null);
    });
    cy.window().then((ventana) => {
      cy.wrap(JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'))).as('inicio');
    });
    cy.get('#scene').focus().trigger('keydown', { key: 'ArrowUp', eventConstructor: 'KeyboardEvent' });
    cy.get('@inicio').then((inicio) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
    cy.get('#scene').trigger('keyup', { key: 'ArrowUp', eventConstructor: 'KeyboardEvent' });
  });

  it('INP-02 · soltar la tecla detiene el desplazamiento', () => {
    cy.window().should((ventana) => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.eq(null);
    });
    cy.window().then((ventana) => {
      cy.wrap(JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'))).as('inicio');
    });
    cy.get('#scene').focus().trigger('keydown', { key: 'w', eventConstructor: 'KeyboardEvent' });
    cy.get('@inicio').then((inicio) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
    cy.get('#scene').trigger('keyup', { key: 'w', eventConstructor: 'KeyboardEvent' });
    // Dejamos que termine la inercia y comparamos dos guardados posteriores.
    cy.then(() => Date.now()).then((parada) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parada + 1000);
      });
    });
    cy.window().then((ventana) => {
      const parado = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      cy.window().should((actual) => {
        const visita = JSON.parse(actual.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parado.savedAt);
        expect(Math.hypot(visita.x - parado.x, visita.z - parado.z)).to.be.lessThan(0.02);
      });
    });
  });

  it('INP-03 · perder el foco de la ventana libera las teclas de movimiento', () => {
    cy.window().should((ventana) => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.eq(null);
    });
    cy.window().then((ventana) => {
      cy.wrap(JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'))).as('inicio');
    });
    cy.get('#scene').focus().trigger('keydown', { key: 'w', eventConstructor: 'KeyboardEvent' });
    cy.get('@inicio').then((inicio) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
    cy.window().trigger('blur');
    // Dejamos que termine la inercia y comparamos dos guardados posteriores.
    cy.then(() => Date.now()).then((parada) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parada + 1000);
      });
    });
    cy.window().then((ventana) => {
      const parado = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      cy.window().should((actual) => {
        const visita = JSON.parse(actual.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parado.savedAt);
        expect(Math.hypot(visita.x - parado.x, visita.z - parado.z)).to.be.lessThan(0.02);
      });
    });
  });

  it('INP-04 · cerrar un diálogo no reanuda una tecla que se mantenía pulsada', () => {
    cy.window().should((ventana) => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.eq(null);
    });
    cy.window().then((ventana) => {
      cy.wrap(JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'))).as('inicio');
    });
    cy.get('#scene').focus().trigger('keydown', { key: 'w', eventConstructor: 'KeyboardEvent' });
    cy.get('@inicio').then((inicio) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
    cy.get('#help').click();
    cy.get('#help-dialog').should('be.visible');
    cy.get('#close-help').click();
    cy.get('#help-dialog').should('not.be.visible');
    // Dejamos que termine la inercia y comparamos dos guardados posteriores.
    cy.then(() => Date.now()).then((parada) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parada + 1000);
      });
    });
    cy.window().then((ventana) => {
      const parado = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      cy.window().should((actual) => {
        const visita = JSON.parse(actual.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parado.savedAt);
        expect(Math.hypot(visita.x - parado.x, visita.z - parado.z)).to.be.lessThan(0.02);
      });
    });
    cy.get('#scene').trigger('keyup', { key: 'w', eventConstructor: 'KeyboardEvent' });
  });

  it('INP-05 · arrastrar y soltar el joystick mueve y detiene al personaje', () => {
    cy.viewport(390, 844);
    cy.window().should((ventana) => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.eq(null);
    });
    cy.window().then((ventana) => {
      cy.wrap(JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'))).as('inicio');
    });
    cy.get('#controls-action').click();
    cy.get('[data-layout=mobile]').click();
    cy.get('#controls-confirm').click();
    arrastrarJoystick();
    cy.get('@inicio').then((inicio) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
    cy.get('#joystick-pad').realMouseUp();
    // Dejamos que termine la inercia y comparamos dos guardados posteriores.
    cy.then(() => Date.now()).then((parada) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parada + 1000);
      });
    });
    cy.window().then((ventana) => {
      const parado = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      cy.window().should((actual) => {
        const visita = JSON.parse(actual.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parado.savedAt);
        expect(Math.hypot(visita.x - parado.x, visita.z - parado.z)).to.be.lessThan(0.02);
      });
    });
  });

  it('INP-06 · perder el foco durante el joystick no deja movimiento atascado', () => {
    cy.viewport(844, 390);
    cy.window().should((ventana) => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.eq(null);
    });
    cy.window().then((ventana) => {
      cy.wrap(JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'))).as('inicio');
    });
    cy.get('#controls-action').click();
    cy.get('[data-layout=mobile]').click();
    cy.get('#controls-confirm').click();
    arrastrarJoystick();
    cy.get('@inicio').then((inicio) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
    cy.window().trigger('blur');
    // La captura sigue viva. Soltar antes de comprobarlo ocultaría la regresión.
    cy.get('#joystick-pad').then(([pad]) => {
      cy.wrap(pad).realMouseMove(0, -pad.getBoundingClientRect().height / 4,
        { position: 'center', keepMouseDownButton: 'left' });
    });
    cy.get('#joystick-thumb').should(thumb => {
      const centre = el => {
        const rect = el.getBoundingClientRect();
        return [rect.left + rect.width / 2, rect.top + rect.height / 2];
      };
      const [x,z] = centre(thumb[0]);
      const [cx,cz] = centre(thumb[0].closest('#joystick-pad'));
      expect(Math.hypot(x-cx,z-cz)).to.be.lessThan(2);
    });
    cy.get('#joystick-pad').realMouseUp();
    // Dejamos que termine la inercia y comparamos dos guardados posteriores.
    cy.then(() => Date.now()).then((parada) => {
      cy.window().should((ventana) => {
        const visita = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parada + 1000);
      });
    });
    cy.window().then((ventana) => {
      const parado = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      cy.window().should((actual) => {
        const visita = JSON.parse(actual.localStorage.getItem('pablo-realm-visit-v1'));
        expect(visita.savedAt).to.be.greaterThan(parado.savedAt);
        expect(Math.hypot(visita.x - parado.x, visita.z - parado.z)).to.be.lessThan(0.02);
      });
    });
  });

  it('INP-07 · avanza con un toque sin arrastrar el joystick', () => {
    cy.viewport(390, 844);
    cy.get('#controls-action').click();
    cy.get('[data-layout=mobile]').click();
    cy.get('#controls-confirm').click();

    cy.window().should(ventana => {
      expect(ventana.localStorage.getItem('pablo-realm-visit-v1')).not.to.be.null;
    }).then(ventana => {
      const inicio = JSON.parse(ventana.localStorage.getItem('pablo-realm-visit-v1'));
      cy.findByRole('button', { name: 'Avanzar', exact: true }).click();
      cy.window().should(actual => {
        const visita = JSON.parse(actual.localStorage.getItem('pablo-realm-visit-v1'));
        expect(Math.hypot(visita.x - inicio.x, visita.z - inicio.z)).to.be.greaterThan(0.2);
      });
    });
  });
});
