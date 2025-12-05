import Rectangle from './Rectangle.js'
import InputHandler from './InputHandler.js'
import Circle from './Circle.js'

export default class Game {
    constructor(width, height) {
        this.width = width
        this.height = height
        
        this.inputHandler = new InputHandler(this)
        
        // Skapa alla objekt i spelet
        this.gameObjects = [
            new Rectangle(this, 50, 50, 100, 100, 'red'),
            new Rectangle(this, 200, 150, 150, 75, 'blue'),
            new Circle(this, 300, 200, 50, 'black')
        ]
    }

    update(deltaTime) {
        // Uppdatera spelet utifrån deltaTime
        this.gameObjects.forEach(obj => obj.update(deltaTime))
        this.elapsedTime += deltaTime;
        if (!this.elapsedTime) this.elapsedTime = 0;
        // Exempel på input-hantering, detta bör hanteras av rektanglarna själva
        if (this.inputHandler.keys.has('r')) {
            this.gameObjects[0].velocityX += 0.001 * deltaTime
        }
        if (this.inputHandler.keys.has('b')) {
            this.gameObjects[1].velocityY -= 0.001 * deltaTime
        }
        if (this.inputHandler.keys.has('g')) {
            this.gameObjects[2].velocityX += 0.001 * deltaTime
            this.gameObjects[2].velocityY -= 0.001 * deltaTime
        }
    }

    draw(ctx) {
        // Rita alla spelobjekt
        this.gameObjects.forEach(obj => obj.draw(ctx))
        ctx.fillStyle = 'black';
        ctx.font = '20px Arial';
        ctx.fillText(`Tid: ${(this.elapsedTime / 1000).toFixed(2)} s`, 10, 30);

    }
}