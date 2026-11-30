AFRAME.registerComponent('folder-slideshow', {
  schema: {
    folder: { type: 'string', default: 'assets/slides' },
    prefix: { type: 'string', default: 'slide' },
    extension: { type: 'string', default: 'jpg' },
    maxSlides: { type: 'number', default: 100 },
  },

  init() {
    this.surface = this.el.querySelector('.slide-surface');
    this.previousTarget = this.el.querySelector('.slide-previous-target');
    this.nextTarget = this.el.querySelector('.slide-next-target');
    this.counter = this.el.querySelector('.slide-counter');
    this.sources = [];
    this.currentSlide = 0;
    this.advanceSlide = this.advanceSlide.bind(this);
    this.previousSlide = this.previousSlide.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);

    this.previousTarget.addEventListener('mousedown', this.previousSlide);
    this.nextTarget.addEventListener('mousedown', this.advanceSlide);
    window.addEventListener('keydown', this.handleKeyDown);
    this.discoverSlides();
  },

  async discoverSlides() {
    for (let number = 1; number <= this.data.maxSlides; number += 1) {
      const source = `${this.data.folder}/${this.data.prefix}${number}.${this.data.extension}`;
      const exists = await this.imageExists(source);

      if (!exists) {
        break;
      }

      this.sources.push(source);
    }

    if (this.sources.length) {
      this.showSlide(0);
    } else {
      console.warn('No numbered slides were found in', this.data.folder);
    }
  },

  imageExists(source) {
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = source;
    });
  },

  showSlide(index) {
    this.currentSlide = index;
    this.surface.setAttribute('material', {
      shader: 'flat',
      color: '#ffffff',
      src: this.sources[index],
    });
    this.counter.setAttribute('value', `${index + 1} / ${this.sources.length}`);
  },

  advanceSlide() {
    if (!this.sources.length) {
      return;
    }

    this.showSlide((this.currentSlide + 1) % this.sources.length);
  },

  previousSlide() {
    if (!this.sources.length) {
      return;
    }

    this.showSlide((this.currentSlide - 1 + this.sources.length) % this.sources.length);
  },

  handleKeyDown(event) {
    if (event.code === 'ArrowLeft') {
      event.preventDefault();
      this.previousSlide();
    } else if (event.code === 'Space' || event.code === 'ArrowRight') {
      event.preventDefault();
      this.advanceSlide();
    }
  },

  remove() {
    this.previousTarget.removeEventListener('mousedown', this.previousSlide);
    this.nextTarget.removeEventListener('mousedown', this.advanceSlide);
    window.removeEventListener('keydown', this.handleKeyDown);
  },
});
