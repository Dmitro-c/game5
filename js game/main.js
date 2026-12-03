import Pokemon from './pokemon.js';
import { generateLog } from './logs.js';
import { random, addLogToDOM, disableButtons } from './utils.js';
import { pokemons } from './pokemons.js';

const $logs = document.querySelector('#logs');
const $control = document.querySelector('.control');
const $select = document.querySelector('#pokemon-select');
const $startFightBtn = document.querySelector('#btn-start-fight');

let player1 = null;
let player2 = null;

const populateSelect = () => {
  if (!$select) return;
  $select.innerHTML = '';

  pokemons.forEach((pokemon, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = pokemon.name;
    $select.appendChild(option);
  });
};

const createAttackCounter = (maxCount, $btn, baseLabel) => {
  let remaining = maxCount;
  $btn.innerText = `${baseLabel} (${remaining})`;

  return () => {
    if (remaining <= 0) {
      $btn.disabled = true;
      return false;
    }

    remaining -= 1;
    $btn.innerText = `${baseLabel} (${remaining})`;

    if (remaining === 0) {
      $btn.disabled = true;
    }
    return true;
  };
};

const renderAttackButtons = () => {
  if (!$control) return;
  $control.innerHTML = '';

  player1.attacks.forEach((attack) => {
    const $btn = document.createElement('button');
    $btn.classList.add('button');

    const useAttack = createAttackCounter(attack.maxCount ?? 6, $btn, attack.name);

    $btn.addEventListener('click', () => {
      if (!useAttack()) return;

      const damageToEnemy = random(attack.minDamage, attack.maxDamage);
      player2.changeHP(damageToEnemy, (damage) => {
        addLogToDOM($logs, generateLog(player2, player1, damage));
      });

      if (player2.hp.current <= 0) {
        alert(`${player2.name} проиграл бой!`);
        disableButtons();
        return;
      }

      const enemyAttacks = player2.attacks || [];
      const enemyAttack = enemyAttacks[random(0, enemyAttacks.length - 1)];
      const enemyDamage = enemyAttack
        ? random(enemyAttack.minDamage, enemyAttack.maxDamage)
        : random(5, 20);

      player1.changeHP(enemyDamage, (damage) => {
        addLogToDOM($logs, generateLog(player1, player2, damage));
      });

      if (player1.hp.current <= 0) {
        alert(`${player1.name} проиграл бой!`);
        disableButtons();
      }
    });

    $control.appendChild($btn);
  });
};

const initBattle = () => {
  const selectedIndex = $select ? Number($select.value) : 0;
  const chosenPokemon = pokemons[selectedIndex] || pokemons[0];
  const enemyCandidates = pokemons.filter((item) => item.name !== chosenPokemon.name);
  const randomEnemy = enemyCandidates[random(0, enemyCandidates.length - 1)] || pokemons[0];

  if ($logs) {
    $logs.innerHTML = '';
  }

  player1 = new Pokemon({
    ...chosenPokemon,
    selectors: 'character',
  });

  player2 = new Pokemon({
    ...randomEnemy,
    selectors: 'enemy',
  });

  renderAttackButtons();
};

populateSelect();
initBattle();

if ($select) {
  $select.addEventListener('change', initBattle);
}

if ($startFightBtn) {
  $startFightBtn.addEventListener('click', initBattle);
}