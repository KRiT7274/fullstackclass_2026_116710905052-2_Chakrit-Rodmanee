document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // ป้องกันไม่ให้หน้ารีเฟรช

    // ดึงค่าที่ผู้ใช้กรอก
    const name = document.getElementById('name').value.trim();
    const statusMessage = document.getElementById('form-status');

    // แสดงข้อความยืนยันเมื่อกดส่ง
    statusMessage.style.color = '#16a34a';
    statusMessage.textContent = `ขอบคุณคุณ ${name}! ส่งข้อความเรียบร้อยแล้ว`;

    // ล้างข้อมูลในฟอร์ม
    this.reset();

    // ซ่อนข้อความแจ้งเตือนหลังจาก 5 วินาที
    setTimeout(() => {
        statusMessage.textContent = '';
    }, 5000);
});