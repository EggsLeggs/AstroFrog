const shareData = {
  title: 'AstroFrog',
  text: 'A text based adventure game about a frog in space!',
  url: 'http://127.0.0.1:5000/home',
};

const btn = document.querySelector('.share-btn');

btn.addEventListener('click', async () => {
  try {
    await navigator.share(shareData);
  } catch (err) {
    alert(
      "This browser doesn't support share buttons or may require this page to use https 😥",
    );
  }
});
