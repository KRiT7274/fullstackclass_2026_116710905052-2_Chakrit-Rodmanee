document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const statusMessage = document.getElementById('form-status');

    statusMessage.style.color = '#16a34a';
    statusMessage.textContent = `ขอบคุณคุณ ${name}! ส่งข้อความเรียบร้อยแล้ว`;

    this.reset();

    setTimeout(() => {
        statusMessage.textContent = '';
    }, 5000);
});