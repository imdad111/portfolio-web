/* Site settings. Edit this file to change the email, form endpoint or behaviour. */
window.App = window.App || { modules: [], ready: false };

App.config = {
  /* Contact form. Set your real email: messages are sent without a page refresh.
     By default this uses FormSubmit (free, no account). The first message you send
     triggers a one-time activation email, click the link in it once.
     To use another service (Formspree, Web3Forms...), paste its URL into `endpoint`. */
  form: {
    email: 'hello@example.com',
    endpoint: '',          // leave empty to build it from `email`
    timeoutMs: 15000,
    successMessage: 'Sent! Thanks for reaching out, I’ll reply within two working days.',
    errorMessage: 'Sorry, that didn’t send. Please try again, or email me directly.'
  },
  /* Header hides on scroll down after this many pixels */
  headerHideAfter: 360
};
