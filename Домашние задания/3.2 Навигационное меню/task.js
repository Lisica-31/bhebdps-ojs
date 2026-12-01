const menuLinks = document.querySelectorAll('.menu__link');

for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].onclick = function() {
        const menuItem = this.closest('.menu__item');

        const subMenu = menuItem.querySelector('.menu_sub');

        if (subMenu) {
            subMenu.classList.toggle('menu_active');
            return false;
        }
    };
}
