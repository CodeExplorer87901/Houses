// Меню ачып-жабуу
document.querySelectorAll('.menu-title').forEach(title => {
  title.addEventListener('click', function () {
    const submenu = this.nextElementSibling;
    submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
  });
});



document.querySelectorAll('.has-children .menu-title').forEach(item => {
    item.addEventListener('click', () => {
      const submenu = item.nextElementSibling;
      item.classList.toggle('open');
      submenu.classList.toggle('show');
    });
  });

// Фильтрация
document.querySelectorAll('.menu li ul li').forEach(item => {
  item.addEventListener('click', function () {
    const text = this.textContent.trim();

    const categoryMap = {
      "Каркасные дома": "profil-brus",
      "Дома": "karkas",
      "Дома из блока": "block",
      "Базы	отдыха": "bazyy",
      "Гостинницы":"hotel",
      "Рестораны":"restaran",
      "Гаражи": "garaj",
      "Детские	игровые площадки":"detii",
      "Беседки":"besedka",

    };

    const selected = categoryMap[text];

    document.querySelectorAll('.card').forEach(card => {
      card.style.display = card.dataset.category === selected ? 'block' : 'none';
    });
  });
});

