//Настройка задание 4.1
// const characters = [
//   {name: 'мечник', health: 10},
//   {name: 'маг', health: 100},
//   {name: 'маг', health: 0},
//   {name: 'лучник', health: 0},
// ];

// const alive = characters.filter(item => item.health > 0);

// console.log(alive);


import { Warrior, Archer, Mage, Dwarf, Crossbowman, Demiurge } from './players.js';

export function play(players) {
  console.log('КОРОЛЕВСКАЯ БИТВА НАЧАЛАСЬ!');
  let round = 1;
  
  while (players.filter(p => !p.isDead()).length > 1) {
    console.log(`\nРАУНД ${round}`);
    

    players.forEach(player => {
      if (player.isDead()) return;
      
      const enemy = player.chooseEnemy(players);
      if (!enemy) return;

      const oldPos = player.position;
      player.moveToEnemy(enemy);
      if (oldPos !== player.position) {
        console.log(`${player.name} движется с ${oldPos} на ${player.position}`);
      }

      player.tryAttack(enemy);
    });
    
    round++;

    if (round > 100) {
      console.log('Битва затянулась, Капитолий устал. Объявляем ничью.');
      return null;
    }
  }

  const winner = players.find(p => !p.isDead());
  console.log(`ПОБЕДИТЕЛЬ: ${winner.name} (${winner.description})!`);
  return winner;
}


//Тестовый запуск
const p1 = new Warrior(0, 'Алёша Попович');
const p2 = new Mage(10, 'Гендальф');
const p3 = new Archer(5, 'Леголас');
play([p1, p2, p3]);
