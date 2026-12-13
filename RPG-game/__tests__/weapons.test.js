import Arm from '../src/js/Arm.js';
import Bow from '../src/js/Bow.js';
import Sword from '../src/js/Sword.js';
import Knife from '../src/js/Knife.js';
import Staff from '../src/js/Staff.js';
import LongBow from '../src/js/LongBow.js';
import Axe from '../src/js/Axe.js';
import StormStaff from '../src/js/StormStaff.js';

describe('Классы оружий', () => {
  test('Корректная инициализация Arm', () => {
    const arm = new Arm();
    expect(arm.name).toBe('Рука');
    expect(arm.attack).toBe(1);
    expect(arm.durability).toBe(Infinity);
    expect(arm.range).toBe(1);
  });

  test('Корректная инициализация Bow', () => {
    const bow = new Bow();
    expect(bow.name).toBe('Лук');
    expect(bow.attack).toBe(10);
    expect(bow.durability).toBe(200);
    expect(bow.range).toBe(3);
  });

  test('Корректная инициализация Sword', () => {
    const sword = new Sword();
    expect(sword.name).toBe('Меч');
    expect(sword.attack).toBe(25);
    expect(sword.durability).toBe(500);
    expect(sword.range).toBe(1);
  });

  test('Корректная инициализация Knife', () => {
    const knife = new Knife();
    expect(knife.name).toBe('Нож');
    expect(knife.attack).toBe(5);
    expect(knife.durability).toBe(300);
    expect(knife.range).toBe(1);
  });

  test('Корректная инициализация Staff', () => {
    const staff = new Staff();
    expect(staff.name).toBe('Посох');
    expect(staff.attack).toBe(8);
    expect(staff.durability).toBe(300);
    expect(staff.range).toBe(2);
  });

  test('Корректная инициализация LongBow', () => {
    const longBow = new LongBow();
    expect(longBow.name).toBe('Длинный лук');
    expect(longBow.attack).toBe(15);
    expect(longBow.durability).toBe(200);
    expect(longBow.range).toBe(4);
  });

  test('Корректная инициализация Axe', () => {
    const axe = new Axe();
    expect(axe.name).toBe('Секира');
    expect(axe.attack).toBe(27);
    expect(axe.durability).toBe(800);
    expect(axe.range).toBe(1);
  });

  test('Корректная инициализация StormStaff', () => {
    const stormStaff = new StormStaff();
    expect(stormStaff.name).toBe('Посох Бури');
    expect(stormStaff.attack).toBe(10);
    expect(stormStaff.durability).toBe(300);
    expect(stormStaff.range).toBe(3);
  });
});