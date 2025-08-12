// objects
class Player {
  constructor (game) {
    this.game = game;
    this.width = 32;
    this.height = 32;
    this.x = 200;
    this.y = 200;
    this.color = this.game.getRandomColor();
    this.colorfill = this.game.getRandomColor();
  }
  //update
  update (dt) {}
  //draw
  draw (ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    ctx.lineWidth = 3;    
    ctx.strokeStyle = this.colorfill;
    ctx.strokeRect(this.x, this.y, this.width, this.height);
  }
}

class Projectile {
  constructor () {}
  //update
  update (dt) {}
  //draw
  draw (ctx) {}
}

class Enemy {
  constructor () {}
  //update
  update (dt) {}
  //draw
  draw (ctx) {}
}

// Game class
class Game {
  constructor (canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.W_WIDTH = this.canvas.width;
    this.W_HEIGHT = this.canvas.height;
    this.isRunning = false;
    this.lastTime = 0;
    this.fps = 60;
    this.frameCount = 0;
    this.lastFpsTime = 0;

    // object
    this.player = new Player(this);



    
    
    // Game start
    this.start()
  }

  getRandomColor() {
    const colors = [
        '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', 
        '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe',
        '#fd79a8', '#00b894', '#00cec9', '#e17055'
        ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  //update
  update (dt) {
    this.player.update(dt);
  }

  //draw
  draw () {
    //Clear Scream  
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.player.draw(this.ctx);

    //Draw FPS
    //this.updateFPS();
  }

  //gameLoop
  gameLoop (currentTime) {
    if (!this.isRunning) return
    const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.02)
    this.lastTime = currentTime

    this.update(deltaTime)
    this.draw()

    requestAnimationFrame(time => this.gameLoop(time))
  }
  //start
  start () {
    this.isRunning = true
    this.lastTime = performance.now()
    this.lastFpsTime = this.lastTime
    requestAnimationFrame(time => this.gameLoop(time))
  }
  //FPS
  updateFPS () {
    this.frameCount++
    const currentTime = performance.now()

    if (currentTime - this.lastFpsTime >= 1000) {
      this.fps = this.frameCount
      this.frameCount = 0
      this.lastFpsTime = currentTime
      console.log(`FPS: ${this.fps}`)
    }
  }
}

// Initialize the game
let game
window.addEventListener('load', () => {
  const canvas = /** @type {HTMLCanvasElement} */ (
    document.querySelector('#canvas1')
  )
  const ctx = canvas.getContext('2d')

  game = new Game(canvas, ctx);
})
