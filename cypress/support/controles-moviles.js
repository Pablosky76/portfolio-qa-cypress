// Se leen todas las cajas en el mismo intento para que un giro no mezcle dos tamaños.
export function comprobarControlesMoviles({ interior = false } = {}) {
  cy.document().should(doc => {
    const { innerWidth: ancho, innerHeight: alto } = doc.defaultView;
    const cajas = new Map();
    function control(selector) {
      const elemento = doc.querySelector(selector);
      expect(elemento, selector).to.exist;
      const rect = elemento.getBoundingClientRect();
      expect(rect.width, selector + ' ancho').to.be.at.least(44);
      expect(rect.height, selector + ' alto').to.be.at.least(44);
      expect(rect.left, selector).to.be.at.least(0);
      expect(rect.top, selector).to.be.at.least(0);
      expect(rect.right, selector).to.be.at.most(ancho);
      expect(rect.bottom, selector).to.be.at.most(alto);
      const centro = doc.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      expect(elemento.contains(centro), selector + ' recibe el toque').to.be.true;
      const solapado = [...cajas].find(([, caja]) =>
        rect.right > caja.left && rect.left < caja.right &&
        rect.bottom > caja.top && rect.top < caja.bottom);
      expect(solapado?.[0], selector + ' sin solapamiento').to.be.undefined;
      cajas.set(selector, rect);
      return rect;
    }

    const joystick = control('#joystick-pad');
    expect(joystick.left + joystick.width / 2).to.be.below(ancho / 2);
    expect(joystick.bottom).to.be.above(alto * .8);
    // Las flechas pertenecen al joystick y comparten su superficie.
    cajas.delete('#joystick-pad');
    for (const paso of ['up', 'down', 'left', 'right']) {
      const flecha = control(`[data-move-step="${paso}"]`);
      expect(flecha.left).to.be.at.least(joystick.left - .1);
      expect(flecha.right).to.be.at.most(joystick.right + .1);
      expect(flecha.top).to.be.at.least(joystick.top - .1);
      expect(flecha.bottom).to.be.at.most(joystick.bottom + .1);
    }
    cajas.set('#joystick-pad', joystick);
    const vista = control('#camera-action');
    const mochila = control('#inventory-action');
    const contextual = control(interior ? '#exit-portal' : '#mount-action');
    const salto = control('#jump-action');
    expect(vista.left).to.be.above(joystick.right);
    expect(vista.right).to.be.below(mochila.left);
    expect(contextual.right).to.be.below(salto.left);
    expect(vista.bottom).to.be.below(contextual.top);
    expect(mochila.bottom).to.be.below(salto.top);
    expect(salto.bottom).to.be.closeTo(joystick.bottom, 1);
    expect(doc.querySelector(interior ? '#mount-action' : '#exit-portal').getClientRects()).to.have.length(0);

    for (const selector of ['#map-action', '#theme-action', '#quality-action', '.camera-tools summary',
      '#sound', '#controls-action', '#help']) {
      expect(control(selector).bottom, selector).to.be.below(joystick.top);
    }
    if (interior) control('.realm-chapters summary');
    else if (!doc.body.classList.contains('portrait-mode')) control('#marker');
  });
}
