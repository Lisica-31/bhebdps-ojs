import Warrior from './Warrior.js';
import Archer from './Archer.js';
import Mage from './Mage.js';
import Dwarf from './Dwarf.js';
import Crossbowman from './Crossbowman.js';
import Demourge from './Demourge.js'; 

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

export const classes = {Warrior, Archer, Mage, Dwarf, Crossbowman, Demourge};