document.querySelectorAll('.order-btn').forEach(button => {
  button.addEventListener('click', function() {
    let price = this.parentElement.getAttribute('data-price');
    let name = this.parentElement.querySelector('p').innerText;

    let orderBox = document.getElementById('order-box');
    let orderText = document.getElementById('order-text');

    orderText.innerText = `${name} narxi: ${price} so'm`;
    orderBox.classList.remove('hidden');
  });
});

document.getElementById('language').addEventListener('change', function() {
  alert("Til o'zgartirildi: " + this.value);
});
