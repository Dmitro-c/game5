class Selectors {
  constructor(name) {
    this.elHP = document.getElementById(`health-${name}`);
    this.elProgressbar = document.getElementById(`progressbar-${name}`);
    this.elImg = document.getElementById(`img-${name}`);
    this.elName = document.getElementById(`name-${name}`);
  }
}

class Pokemon extends Selectors {
  constructor({ name, hp, type, selectors, attacks = [], img }) {
    super(selectors);

    this.name = name;
    this.hp = {
      current: hp,
      total: hp,
    };
    this.type = type;
    this.attacks = attacks;
    this.img = img;

    if (this.elName) {
      this.elName.innerText = this.name;
    }

    if (this.elImg && this.img) {
      this.elImg.src = this.img;
      this.elImg.alt = this.name;
      this.elImg.onerror = () => {
        this.elImg.src = `./assets/${this.name}.webp`;
      };
    }

    this.renderHP();
  }

  renderHPLife = () => {
    const { elHP, hp: { current, total } } = this;
    if (!elHP) return;
    elHP.innerText = `${current} / ${total}`;
  };

  renderProgressbarHP = () => {
    const { elProgressbar, hp: { current, total } } = this;
    if (!elProgressbar) return;

    const percent = (current / total) * 100;
    elProgressbar.style.width = `${percent}%`;
    elProgressbar.classList.remove('low', 'critical');

    if (percent < 20) {
      elProgressbar.classList.add('critical');
    } else if (percent < 60) {
      elProgressbar.classList.add('low');
    }
  };

  renderHP = () => {
    this.renderHPLife();
    this.renderProgressbarHP();
  };

  changeHP = (count, cb) => {
    const actualDamage = Math.min(count, this.hp.current);
    this.hp.current -= actualDamage;

    if (this.hp.current <= 0) {
      this.hp.current = 0;
    }

    this.renderHP();
    cb && cb(actualDamage);
  };
}

export default Pokemon;