import * as actions from './actions';

export default function createSandbox(credentials, lenderName, sandbox) {
  cy.session('default', () => {
    const { email, password } = credentials;

    actions.signIn(email, password);
    actions.visitSandbox();
    actions.setCurrentLender(lenderName);
    actions.createSandbox(sandbox);
  });
}
