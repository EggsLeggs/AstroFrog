isEmpty = () => {
  const loginMethod = document.getElementById('form-box').dataset.loginmethod;
  const button = document.getElementById('btn');
  const email = document.getElementById('email-input').value;
  const password = document.getElementById('password-input').value;
  switch (loginMethod) {
    case 'signup':
      const username = document.getElementById('username-input').value;
      if (username !== '' && email !== '' && password !== '') {
        button.removeAttribute('disabled');
      } else {
        button.setAttribute('disabled', true);
      }
      break;
    default:
      if (email !== '' && password !== '') {
        button.removeAttribute('disabled');
      } else {
        button.setAttribute('disabled', true);
      }
      break;
  }
};
