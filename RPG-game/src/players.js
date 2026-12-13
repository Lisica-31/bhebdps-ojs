import Player from './Player.js';
import { Sword, Bow, Staff, Axe, LongBow, StormStaff } from './weapons.js';

export class Warrior extends Player {
    constructor(position, name) {
        super(position, name);
        this.life = 120;
        this.initialLife = 120;
        this.speed = 2;
        this.description = 'Воин';
        this.weapon = new Sword();
    }

    takeDamage(damage) {
        if (this.life < this.initialLife / 2 && this.getLuck() > 0.8) {
            this.magic -= damage;
            if (this.magic < 0) {
                this.life += this.magic;
                this.magic = 0;
            }
            if (this.life < 0) this.life = 0;
        } else {
            super.takeDamage(damage);
        }
    }
}


export class Archer extends Player {
    constructor(position, name) {
        super(position, name);
        this.life = 80;
        this.magic = 35;
        this.attack = 5;
        this.agility = 10;
        this.description = 'Лучник';
        this.weapon = new Bow();
    }

    getDamage(distance) {
        if (distance > this.weapon.range) return 0;
        return ((this.attack + this.weapon.getDamage()) * this.getLuck() * distance) / this.weapon.range;
    }
}

export class Mage extends Player {
    constructor(position, name) {
        super(position, name);
        this.life = 70;
        this.magic = 100;
        this.attack = 5;
        this.agility = 8;
        this.description = 'Маг';
        this.weapon = new Staff();
    }

    takeDamage(damage) {
        if (this.magic > 50) {
            this.magic -= 12;
            super.takeDamage(damage / 2);
        } else {
            super.takeDamage(damage);
        }
    }  
}


export class Dwarf extends Warrior {
    constructor(position, name) {
        super(position, name);
        this.life = 130;
        this.initialLife = 130;
        this.attack = 15;
        this.luck = 20;
        this.description = 'Гном';
        this.weapon = new Axe();
    }

    takeDamage(damage) {
        this.hitCount++;
        if (this.hitCount % 6 === 0 && this.getLuck() > 0.5) {
            super.takeDamage(damage / 2);
        } else {
            super.takeDamage(damage);
        }
    }
}

export class Crossbowman extends Archer {
    constructor(position, name) {
        super(position, name);
        this.life = 85;
        this.attack = 8;
        this.agility = 20;
        this.luck = 15;
        this.description = 'Арбалетчик';
        this.weapon = new LongBow();
    }
}

export class Demiurge extends Mage {
    constructor(position, name) {
        super(position, name);
        this.life = 80;
        this.magic = 120;
        this.attack = 6;
        this.luck = 12;
        this.description = 'Демиург';
        this.weapon = new StormStaff();
    }

    getDamage(distance) {
        let damage = super.getDamage(distance);
        if (this.magic > 0 && this.getLuck() > 0.6) {
            damage *= 1.5;
        }
        return damage;
    }
}

