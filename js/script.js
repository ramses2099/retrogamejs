// objects
class RectangleShape {
  constructor (x, y, w, h, vx, vy, rotation, rotationSpeed, pulse) {
    this.x = x
    this.y = y
    this.w = w || 32
    this.h = h || 32
    this.type = 'rectangle'
    this.vx = vx || 0
    this.vy = vy || 0
    this.rotation = rotation || 0
    this.rotationSpeed = rotationSpeed || 0
    this.pulse = pulse || 0
  }
}

class CircleShape {
  constructor (x, y, r, vx, vy, rotation, rotationSpeed) {
    this.x = x
    this.y = y
    this.r = r || 32
    this.type = 'circle'
    this.vx = vx || 0
    this.vy = vy || 0
    this.rotation = rotation || 0
    this.rotationSpeed = rotationSpeed || 0
    this.pulse = pulse || 0
  }
}

class TriangleShape {
  constructor (x, y, size, vx, vy, rotation, rotationSpeed) {
    this.x = x
    this.y = y
    this.size = size || 32
    this.type = 'triangle'
    this.vx = vx || 0
    this.vy = vy || 0
    this.rotation = rotation || 0
    this.rotationSpeed = rotationSpeed || 0
    this.pulse = pulse || 0
  }
}

class Player {
  constructor (game) {
    this.game = game
    this.colorStroke = this.game.getRandomColor()
    this.colorFill = this.game.getRandomColor()
    this.shape = new RectangleShape(200, 200, 32, 32)
  }
  //update
  update (dt) {
    // Applie global forces
    this.shape.vx += this.game.settings.globalForce.x * dt
    this.shape.vy += this.game.settings.globalForce.x * dt

    // Applie gravity force
    this.shape.vy += this.game.settings.gravity * dt * 60

    // Apply friction
    this.shape.vx *= this.game.settings.friction
    this.shape.vy *= this.game.settings.friction

    // Update position
    this.shape.x += this.shape.vx * dt * 60
    this.shape.y += this.shape.vy * dt * 60

    // Update rotation
    this.shape.rotation += this.shape.rotationSpeed * dt * 60

    // Boundary collision with bounce
    if (this.shape.y - this.shape.h < 0 || this.shape.y + this.shape.h > this.game.W_HEIGHT) {
      this.shape.vy *= -this.game.settings.bounceStrength
      this.shape.y = Math.max(
        this.shape.h,
        Math.min(this.game.W_HEIGHT - this.shape.h, this.shape.y)
      )      
    }
  }
  //draw
  draw (ctx) {
    ctx.fillStyle = this.colorFill
    ctx.fillRect(this.shape.x, this.shape.y, this.shape.w, this.shape.h)
    ctx.lineWidth = 3
    ctx.strokeStyle = this.colorStroke
    ctx.strokeRect(this.shape.x, this.shape.y, this.shape.w, this.shape.h)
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
    this.canvas = canvas
    this.ctx = ctx
    this.W_WIDTH = this.canvas.width
    this.W_HEIGHT = this.canvas.height
    this.isRunning = false
    this.lastTime = 0
    this.fps = 60
    this.frameCount = 0
    this.lastFpsTime = 0

    // Game settings
    this.settings = {
      showTrails: false,
      gravity: 0.1,
      friction: 0.99,
      bounceStrength: 0.8,
      globalForce: { x: 0, y: 0 }
    }

    // object
    this.player = new Player(this)

    // Game start
    this.start()
  }

  getRandomColor () {
    const colors = [
      '#ff6b6b',
      '#4ecdc4',
      '#45b7d1',
      '#f9ca24',
      '#f0932b',
      '#eb4d4b',
      '#6c5ce7',
      '#a29bfe',
      '#fd79a8',
      '#00b894',
      '#00cec9',
      '#e17055'
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  //update
  update (dt) {
    this.player.update(dt)
  }

  //draw
  draw () {
    //Clear Scream
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    this.player.draw(this.ctx)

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

  game = new Game(canvas, ctx)
})
