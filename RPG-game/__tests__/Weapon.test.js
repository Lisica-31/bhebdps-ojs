import Weapon from '../src/js/Weapon.js';

describe('Класс Weapon', () => {
    let weapon;

    beforeEach(() => {
        weapon = new Weapon('Тестовое оружие', 10, 100, 2);
    });

    test('Корректная инициализация', () => {
        expect(weapon.name).toBe('Тестовое оружие');
        expect(weapon.attack).toBe(10);
        expect(weapon.durability).toBe(100);
        expect(weapon.initDurability).toBe(100);
        expect(weapon.range).toBe(2);
    });


    test('Метод takeDamage уменьшает прочность', () => {
        weapon.takeDamage(30);
        expect(weapon.durability).toBe(70);
    });
    test('Метод takeDamage не опускает прочность ниже нуля', () => {
        weapon.takeDamage(150);
        expect(weapon.durability).toBe(0);
    });
    test('Метод takeDamage не уменьшает бесконечную прочность', () => {
        const infiniteWeapon = new Weapon('Бесконечное', 10, Infinity, 1);
        infiniteWeapon.takeDamage(100);
        expect(infiniteWeapon.durability).toBe(Infinity);
    });


    test('Метод getDamage возвращает полный урон при хорошей прочности', () => {
        weapon.takeDamage(10);
        expect(weapon.getDamage()).toBe(10);
    });
    test('Метод getDamage возвращает половину урона при низкой прочности', () => {
        weapon.takeDamage(80);
        expect(weapon.getDamage()).toBe(5); // 10 / 2
    });
    test('Метод getDamage возвращает 0, если оружие сломано', () => {
        weapon.takeDamage(100);
        expect(weapon.getDamage()).toBe(0);
    });

    
    test('Метод isBroken возвращает true для сломанного оружия', () => {
        weapon.takeDamage(100);
        expect(weapon.isBroken()).toBe(true);
    });
    test('Метод isBroken возвращает false для целого оружия', () => {
        expect(weapon.isBroken()).toBe(false);
    });
});
