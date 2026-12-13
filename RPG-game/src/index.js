//Настройка задание 4.1
// const characters = [
//   {name: 'мечник', health: 10},
//   {name: 'маг', health: 100},
//   {name: 'маг', health: 0},
//   {name: 'лучник', health: 0},
// ];

// const alive = characters.filter(item => item.health > 0);

// console.log(alive);


import './css/style.css';

import {play} from './js/game.js';

//Тестовый запуск
import Warrior from './js/Warrior.js';
import Mage from './js/Mage.js';
import Archer from './js/Archer.js';

const p1 = new Warrior(0, 'Алёша Попович');
const p2 = new Mage(10, 'Гендальф');
const p3 = new Archer(5, 'Леголас');
play([p1, p2, p3]);
