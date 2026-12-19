scene.setBackgroundColor(9)


// 1. FLOOR COMMAND: Creates a solid green floor at the bottom
let floor = sprites.create(image.create(160, 20), SpriteKind.Food)
floor.image.fill(7)
floor.setPosition(80, 118)

// 2. DINO COMMAND: Creates your player character
let dino = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . 7 7 7 7 7 7 . .
    . . . . . . . . 7 1 7 7 7 7 . .
    . . . . . . . . 7 7 7 7 7 7 . .
    . . . . . . . . 7 7 7 7 . . . .
    . 7 . . . . . 7 7 7 7 7 7 . . .
    . 7 7 . . . 7 7 7 7 7 . . . . .
    . . 7 7 7 7 7 7 7 7 7 . . . . .
    . . . 7 7 7 7 7 7 7 . . . . . .
    . . . . 7 7 7 7 7 . . . . . . .
    . . . . 7 . . . 7 . . . . . . .
    . . . . 7 7 . . 7 7 . . . . . .
`, SpriteKind.Player)
dino.setPosition(30, 102)

let isJumping = false

// 3. FLOOR COLLISION: Keeps the dino standing on top of the floor
game.onUpdate(function () {
    if (dino.bottom >= floor.top) {
        dino.bottom = floor.top
        dino.vy = 0
        dino.ay = 0
        isJumping = false
    }
})

// 4. JUMP COMMAND: Press Spacebar, Z, or A button to jump
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!isJumping) {
        isJumping = true
        dino.vy = -210
        dino.ay = 500
    }
})

// 5. CACTUS COMMAND: Spawns moving cacti on top of the floor
game.onUpdateInterval(1500, function () {
    let cactus = sprites.createProjectileFromSide(img`
        . . . . 7 7 . . . .
        . . 7 . 7 7 . 7 . .
        . . 7 . 7 7 . 7 . .
        . . 7 7 7 7 7 7 . .
        . . . . 7 7 . . . .
        . . . . 7 7 . . . .
        . . . . 7 7 . . . .
        . . . . 7 7 . . . .
    `, randint(-120, -85), 0)
    cactus.bottom = floor.top
    cactus.setKind(SpriteKind.Enemy)
    info.changeScoreBy(1)
})

// 6. GAME OVER COMMAND: Ends the game if Dino touches a cactus
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.over(false)
})
