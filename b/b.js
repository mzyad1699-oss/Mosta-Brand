function sendOrder() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  let color = localStorage.getItem("color");
  let size = localStorage.getItem("size");
  let product = localStorage.getItem("product");

  let message = `طلب جديد:
المنتج: ${product}
اللون: ${color}
المقاس: ${size}

الاسم: ${name}
رقم الهاتف: ${phone}
العنوان: ${address}`;

  let url = `https://wa.me/201XXXXXXXXX?text=${encodeURIComponent(message)}`;
  window.open(url);
}



function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function goToCheckout() {
    // الخطوة 1: حفظ البيانات في الذاكرة الأول
    localStorage.setItem('selectedProduct', document.getElementById('modalTitle').innerText);
    localStorage.setItem('selectedColor', document.getElementById('color').value);
    localStorage.setItem('selectedSize', document.getElementById('size').value);
    
    // الخطوة 2: بعد ما حفظنا، نروح للصفحة التانية
    window.location.href = "in.html";
}

// تحديد عناصر المودال
const modal = document.getElementById('modal');


// وظيفة قفل المودال
function closeModal() {
    modal.style.display = 'none';
    
    // إرجاع السكرول
    document.body.style.overflow = 'auto';
}

// قفل المودال لو المستخدم داس في أي حتة بره الكارت
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

function changeCardSlide(button, direction) {
    // بنجيب الحاوية اللي فيها الزرار اللي اتداس عليه
    const container = button.parentElement.querySelector('.slider-images');
    const slides = container.querySelectorAll('.card-slide');
    
    // بنعرف الصورة الحالية اللي واخدة active
    let activeIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
    
    // نشيل الـ active من الصورة الحالية
    slides[activeIndex].classList.remove('active');
    
    // نحسب رقم الصورة الجديدة
    activeIndex += direction;
    
    if (activeIndex >= slides.length) {
        activeIndex = 0;
    } else if (activeIndex < 0) {
        activeIndex = slides.length - 1;
    }
    
    // نضيف الـ active للصورة الجديدة
    slides[activeIndex].classList.add('active');
}

function openProductModal(name, price, description, sizes, colors) {
    // 1. تغيير النصوص (تأكد إن الـ IDs دي موجودة في الـ HTML)
    if(document.getElementById('modalTitle')) document.getElementById('modalTitle').innerText = name;
    if(document.getElementById('modalPrice')) document.getElementById('modalPrice').innerText = price;
    if(document.getElementById('modalDescription')) document.getElementById('modalDescription').innerText = description;

    // 2. تحديث المقاسات (كودك اللي إنت كاتبه صح)
    const sizeSelect = document.getElementById('size');
    if(sizeSelect) {
        sizeSelect.innerHTML = ''; 
        sizes.forEach(size => {
            let opt = document.createElement('option');
            opt.value = size; opt.innerText = size;
            sizeSelect.appendChild(opt);
        });
    }

    // 3. تحديث الألوان
    const colorSelect = document.getElementById('color');
    if(colorSelect) {
        colorSelect.innerHTML = '';
        colors.forEach(color => {
            let opt = document.createElement('option');
            opt.value = color; opt.innerText = color;
            colorSelect.appendChild(opt);
        });
    }

    // 4. أهم سطر: إظهار المودال (تأكد إن الـ ID هو modal)
    const modal = document.getElementById('modal');
    if(modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    } else {
        console.error("مش لاقي مودال بالـ ID ده يا زياد!");
    }

    document.getElementById('modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

window.onload = function() {
    const toast = document.getElementById('welcome-msg');
    
    // 1. تظهر الرسالة
    toast.classList.add('show');
    
    // 2. تختفي بعد 3 ثواني (3000 مللي ثانية)
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
};