import Arm from './Arm.js';
import Knife from './Knife.js';

export default class Player {
    constructor (position, name) {
        this.life = 100;
        this.magic = 20;
        this.speed = 1;
        this.attack = 10;
        this.agility = 5;
        this.luck = 10;
        this.description = 'Игрок';
        this.weapon = new Arm();
        this.position = position;
        this.name = name;

        this.initialLife = this.life;
        this.hitCount = 0;
    }

    getLuck() {
        return (Math.random() * 100 + this.luck) / 100;
    }

    getDamage(distance) {
        if (distance > this.weapon.range) return 0;
        const weaponDamage = this.weapon.getDamage();
        return ((this.attack + weaponDamage) * this.getLuck()) / distance;
    }

    takeDamage(damage) {
        this.life -= damage;
        if (this.life < 0) this.life = 0;
    }

    isDead() {
        return this.life === 0;
    }


    moveLeft (distance) {
        const moveDist = Math.min(distance, this.speed);
        this.position -= moveDist;
    }
    moveRight (distance) {
        const moveDist = Math.min(distance, this.speed);
        this.position += moveDist;
    }
    move (distance) {
        if (distance < 0) {
            this.moveLeft(Math.abs(distance));
        } else {
            this.moveRight(distance);
        }
    }

    isAttackBlocked() {
        return this.getLuck() > (100 - this.luck) / 100;
    }

    dodged() {
         return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
    }

    takeAttack (damage) {
        if (this.isAttackBlocked()) {
            this.weapon.takeDamage(damage);
            console.log(`${this.name} заблокировал атаку! Оружие повреждено.`);
        } else if (!this.dodged()) {
            console.log(`${this.name} уклонился от атаки!`);
        } else {    
            this.takeDamage(damage);
            console.log(`${this.name} получил ${damage.toFixed(2)} урона. Осталось жизней: ${this.life.toFixed(2)}`);
        } 
    }


    checkWeapon () {
        if (this.weapon.isBroken()) {
            if (this.weapon.name !== 'Нож' && this.weapon.name !== 'Рука') {
                this.weapon = new Knife();
            } else if (this.weapon.name === 'Нож') {
                this.weapon = new Arm();
            }
        }
    }


    tryAttack (enemy) {
        const distance = Math.abs(this.position - enemy.position);
        if (distance > this.weapon.range) {
            console.log(`${this.name} не достает до ${enemy.name}.`);
            return;
        }

        this.weapon.takeDamage(10 * this.getLuck());
        this.checkWeapon();

        let damage = this.getDamage(distance);
    
        if (distance === 0) {
            console.log(`${this.name} бьет в ближним бою! ${enemy.name} отлетает на 1 позицию.`);
            enemy.moveRight(1);
            damage *= 2;
        }
    
        console.log(`${this.name} (${this.description}) атакует ${enemy.name}! Урон ${damage.toFixed(2)}:`);
        enemy.takeAttack(damage);
    } 

    chooseEnemy (players) {
        const aliveEnemies = players.filter(p => p !== this && !p.isDead());
        if (aliveEnemies.length === 0) return null;
    
        return aliveEnemies.reduce((min, p) => (p.life < min.life ? p : min), aliveEnemies[0]);
    } 

    moveToEnemy(enemy) {
        const distance = enemy.position - this.position;
        this.move(distance);
    }


    turn (players) {
        const enemy = this.chooseEnemy(players);
        if (!enemy) return;

        this.moveToEnemy(enemy);
        this.tryAttack(enemy);
    }

}
