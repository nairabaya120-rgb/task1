// التحقق من نموذج الحجز وإظهار رسالة تأكيد
const form = document.getElementById('bookingForm');
const alertBox = document.getElementById('bookingAlert');
const dateInput = document.getElementById('bDate');

// منع اختيار تاريخ في الماضي
dateInput.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
    }

    const name = document.getElementById('bName').value.trim();
    const date = dateInput.value;
    const time = document.getElementById('bTime').value;
    const guests = document.getElementById('bGuests');
    const guestsText = guests.options[guests.selectedIndex].text;

    alertBox.textContent = `شكرًا ${name}! تم تأكيد حجزك بتاريخ ${date} الساعة ${time} (${guestsText}).`;
    alertBox.classList.remove('d-none');

    bootstrap.Modal.getInstance(document.getElementById('bookingModal')).hide();
    form.reset();
    form.classList.remove('was-validated');
});

// إغلاق قائمة الجوال تلقائيًا عند الضغط على رابط
document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
        const menu = document.getElementById('mainNav');
        if (menu.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});
