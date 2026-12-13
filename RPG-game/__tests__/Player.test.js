import Player from '../src/js/Player.js';
import Arm from '../src/js/Arm.js';
import Knife from '../src/js/Knife.js';

describe('Класс Player', () => {
    let player;

    beforeEach(() => {
        player = new Player(10, 'Тестовый Игрок');
    });

    test('Корректная инициализация', () => {
        expect(player.life).toBe(100);
        expect(player.position).toBe(10);
        expect(player.name).toBe('Тестовый Игрок');
        expect(player.weapon instanceof Arm).toBe(true);
    });

    test('Метод move корректно меняет позицию', () => {
        player.move(5); 
        expect(player.position).toBe(11); 
        player.move(-10);
        expect(player.position).toBe(10); 
    });

    test('Метод isDead возвращает true при 0 жизней', () => {
        player.life = 0;
        expect(player.isDead()).toBe(true);
        player.life = 10;
        expect(player.isDead()).toBe(false);
    });

    test('Метод takeDamage уменьшает жизни', () => {
        player.takeDamage(30);
        expect(player.life).toBe(70);
        player.takeDamage(100);
        expect(player.life).toBe(0);
    });

    test('Метод checkWeapon меняет сломанное оружие на нож (а нож на руку)', () => {
        player.weapon.durability = 0;

        import('../src/js/Sword.js').then(({ default: Sword }) => {
            player.weapon = new Sword();
            player.weapon.durability = 0;
            player.checkWeapon();
            expect(player.weapon instanceof Knife).toBe(true);

            player.weapon.durability = 0;
            player.checkWeapon();
            expect(player.weapon instanceof Arm).toBe(true);
        });
    });

    test('Метод chooseEnemy выбирает врага с наименьшим здоровьем', () => {
        const enemy1 = new Player(20, 'Враг 1');
        enemy1.life = 50;
        const enemy2 = new Player(30, 'Враг 2');
        enemy2.life = 20;
        const enemy3 = new Player(40, 'Враг 3');
        enemy3.life = 0;

        const players = [player, enemy1, enemy2, enemy3];
        expect(player.chooseEnemy(players)).toBe(enemy2);
    });
});
