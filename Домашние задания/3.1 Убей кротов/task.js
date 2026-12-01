(() => {
  let dead = 0, lost = 0;

  const getHole = index => document.getElementById(`hole${index}`);
  const deadEl = document.getElementById('dead');
  const lostEl = document.getElementById('lost');

  const reset = (message) => {
    alert(message);
    dead = 0;
    lost = 0;
    deadEl.textContent = dead;
    lostEl.textContent = lost;
  };

  for (let i = 1; i <= 9; i++) {
    getHole(i).onclick = () => {
      const hole = getHole(i);
      if (hole.className.includes('hole_has-mole')) {
        dead++;
        deadEl.textContent = dead;
        if (dead >= 10) {
          reset('Победа! Вы убили 10 кротов!');
        }
      } else {
        lost++;
        lostEl.textContent = lost;
        if (lost >= 5) {
          reset('Игра окончена! Вы промахнулись 5 раз.');
        }
      }
    };
  }
})();
