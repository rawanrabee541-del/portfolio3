function changeContent(imageSrc, bgColor) {
    // 1. تغيير صورة القهوة مع تأثير تلاشي (Fade)
    const img = document.querySelector('.coffee-img');
    img.style.opacity = '0'; // إخفاء الصورة مؤقتاً
    
    setTimeout(() => {
        img.src = imageSrc; // تغيير مصدر الصورة
        img.style.opacity = '1'; // إظهار الصورة الجديدة
    }, 300);

    // 2. تغيير لون خلفية الموقع بالكامل بسلاسة
    document.body.style.transition = "background 0.5s ease";
    document.body.style.backgroundColor = bgColor;

    // 3. تحديث شكل النقاط (Dots) النشطة
    const dots = document.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    event.target.classList.add('active');
}