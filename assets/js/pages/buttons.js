document.querySelectorAll('.alert-custom-close').forEach(button => {
    button.addEventListener('click', () => button.parentElement.remove());
});
