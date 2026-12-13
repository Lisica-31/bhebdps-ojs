import Warrior from '../src/js/Warrior.js';
import Archer from '../src/js/Archer.js';
import Mage from '../src/js/Mage.js';
import Dwarf from '../src/js/Dwarf.js';
import Crossbowman from '../src/js/Crossbowman.js';
import Demourge from '../src/js/Demourge.js';

describe('Классы персонажей', () => {
    test('Корректная инициализация Warrior', () => {
        const warrior = new Warrior(0, 'Воин');
        expect(warrior.life).toBe(120);
        expect(warrior.description).toBe('Воин');
        expect(warrior.weapon.name).toBe('Меч');
    });

    test('Корректная инициализация Archer', () => {
        const archer = new Archer(0, 'Лучник');
        expect(archer.life).toBe(80);
        expect(archer.weapon.name).toBe('Лук');
    });

    test('Корректная инициализация Mage', () => {
        const mage = new Mage(0, 'Маг');
        expect(mage.life).toBe(70);
        expect(mage.weapon.name).toBe('Посох');
    });

    test('Корректная инициализация Dwarf', () => {
        const dwarf = new Dwarf(0, 'Гном');
        expect(dwarf.life).toBe(130);
        expect(dwarf.weapon.name).toBe('Секира');
    });

    test('Корректная инициализация Crossbowman', () => {
        const crossbowman = new Crossbowman(0, 'Арбалетчик');
        expect(crossbowman.life).toBe(85);
        expect(crossbowman.weapon.name).toBe('Длинный лук');
    });

    test('Корректная инициализация Demourge', () => {
        const demourge = new Demourge(0, 'Демиург');
        expect(demourge.life).toBe(80);
        expect(demourge.weapon.name).toBe('Посох Бури');
    });
});
