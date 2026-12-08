
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var userName = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var otzv = document.getElementById('otzv').value;

    localStorage.setItem('userName', userName);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userOtzv', otzv);

    this.style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';
});
window.addEventListener('load', function () {
    var savedName = localStorage.getItem('userName');
    var savedEmail = localStorage.getItem('userEmail');
    var savedOtzv = localStorage.getItem('userOtzv');

    if (savedName) {
        var greeting = document.getElementById('greeting');
        greeting.textContent = 'Добрый день, ' + savedName;
        greeting.style.display = 'block';

        if (savedEmail) {
            document.getElementById('email').value = savedEmail;
        }

        if (savedOtzv) {
            document.getElementById('otzv').value = savedOtzv;
        }
    }
});


