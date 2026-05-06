document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('userName').value;
    const phone = document.getElementById('phone').value; 
    const phone2 = document.getElementById('phone2').value;
    const govSelect = document.getElementById('userGovernorate');
    const address = document.getElementById('userAddress').value;

    // سحب السعر من الـ data-price بتاع المحافظة المختارة
    const selectedOption = govSelect.options[govSelect.selectedIndex];
    const shippingCost = selectedOption.getAttribute('data-price') || "0";

    const productName = localStorage.getItem('selectedProduct') || "منتج غير محدد";
    const color = localStorage.getItem('selectedColor') || "غير محدد";
    const size = localStorage.getItem('selectedSize') || "غير محدد";

    // شرط منع التكرار (الهزة)
    if (phone === phone2 && phone !== "") {
        alert("⚠️ عفواً، لا يمكن استخدام نفس الرقم في الخانتين.");
        const extraInput = document.getElementById('phone2');
        extraInput.classList.add('input-error');
        setTimeout(() => extraInput.classList.remove('input-error'), 500);
        return;
    }

    // تجهيز الرسالة شاملة سعر الشحن
    const myPhoneNumber = "201065968241"; 
    const whatsappMessage = `*📦 طلب جديد من MOSTA Lord* %0A%0A` + 
                            `* المنتج:* ${productName} %0A` + 
                            `*👤 بيانات العميل:* %0A` + 
                            `* اللـون:* ${color} %0A` + 
                            `* المقـاس:* ${size} %0A%0A` +
                            `* الاسم:* ${name} %0A` + 
                            `* رقم الموبايل:* ${phone} %0A` + 
                            `* المحافظة:* ${govSelect.value} %0A` + 
                            `* سعر الشحن:* ${shippingCost} ج %0A` + // السعر انضاف هنا
                            `* العنوان:* ${address}`;

    window.open(`https://wa.me/${myPhoneNumber}?text=${whatsappMessage}`, '_blank');
});

// كود إضافي عشان السعر يظهر للعميل وهو بيختار (اختياري)
document.getElementById('userGovernorate').addEventListener('change', function() {
    const price = this.options[this.selectedIndex].getAttribute('data-price');
    const display = document.getElementById('shipping-info');
    const costVal = document.getElementById('shipping-cost');
    if(price) {
        costVal.innerText = price;
        display.style.display = 'block';
    }
});