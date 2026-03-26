/*
    Major problem to fix:
        balls gain energy (particularly green one).
        The energy gain is way too noticeable...Euler integration?
        NTS: analyze energy changes
*/

import Renderer from "./renderer.js"
import Ball from "./ball.js"
import physicsEngine from "./physicsEngine.js"

const canvas = document.querySelector("canvas")
const canvasWidth = canvas.offsetWidth
const canvasHeight = canvas.offsetHeight
const ctx = canvas.getContext("2d")

ctx.translate(0, canvasHeight)
ctx.scale(1, -1) //transform the coordinate system to cartesian plane
//make sky blue background
ctx.fillStyle = "skyblue"
ctx.rect(0, 0, canvasWidth, canvasHeight)
ctx.fill()

//irl-simulation ratios

const irlLengthInput = document.querySelector("#irlLength")
const irlLength = irlLengthInput.value

const METER_TO_PIXEL = canvasHeight / irlLength
const PIXEL_TO_METER = 1 / METER_TO_PIXEL

//all calculations are done in pixels and only changed to meters for display
//let's make some balls

const ball = new Ball({
    position: {x: 100, y: 100},
    velocity: {x: 5, y: 5 * METER_TO_PIXEL},
    radius: 10,
    color: "black",
    wallRestitution: 0.5
}) /*
    ball class needs to be reconfigured so that:
    input velocity is total velocity
    function from physicsEngine resolves velocity vector
*/

const ball2 = new Ball({
    position: {x: 10, y: 70},
    velocity: {x: 100, y: 100},
    radius: 5,
    color: "green"
})

const balls = [ball, ball2]

let deltaTime, timeLapse, initialTimeStamp //NTS: use last two vars to find time lapse 4 whole simulation
let lastTime = 0 //set initial value

function animate(timestamp) { //timestamp automatically passed by browser when animation fram reqeuested
    
    if (lastTime === 0) deltaTime = 0
    else deltaTime = Math.min(timestamp - lastTime, 30) //clamps deltaTime to 30ms (~33 FPS)
    lastTime = timestamp
    

    for (let i = 0; i < balls.length; i++) {
        update(balls[i]) //update ball position and velocity
        //collision handling
        //decided to ignore collisions with corners ...might need to fix that?
        const wall = checkForCollisions(balls[i])
        if (wall != 0) {
            balls[i].velocity = physicsEngine.handleBallWallCollision(METER_TO_PIXEL, balls[i].velocity, balls[i].wallRestitution, wall) //velocity correction
            
            switch (wall) {
                case 1:
                    balls[i].position.y = canvasHeight - balls[i].radius
                    break
                case 2:
                    balls[i].position.x = canvasWidth - balls[i].radius
                    break
                case 3:
                    balls[i].position.y = balls[i].radius
                    break
                case 4:
                    balls[i].position.x = balls[i].radius
                    break           
                default:
                    throw new Error("Wall value invalid")
            } //POSITION CORRECTION
        }
    }

    //clear canvas
    ctx.clearRect(0, 0, canvasWidth, canvasHeight)
    ctx.beginPath()
    ctx.fillStyle = "skyblue"
    ctx.rect(0, 0, canvasWidth, canvasHeight)
    ctx.fill()

    Renderer.render(ctx, balls)

    requestAnimationFrame(animate)
}

function update(ball) {
    //updates state of balls to next frame state
    ball.position = physicsEngine.calculateNewPosition(METER_TO_PIXEL, ball.position, ball.velocity, deltaTime/1000)

    ball.velocity = physicsEngine.calculateNewVelocity(METER_TO_PIXEL, ball.velocity, deltaTime/1000)

    //also update resultantVelocity and angle of motion with +ve x-axis
    let { magnitude, direction } = physicsEngine.getResultantVector(ball.velocity)
    ball.resultantVelocity = magnitude
    ball.angle = direction
}

function checkForCollisions(ball) {
    /*
        walls numbered as follows:
            top: 1
            right: 2
            bottom: 3
            left: 4
    */
   //top wall
    if (ball.position.y + ball.radius >= canvasHeight) return 1
    //bottom wall
    else if (ball.position.y - ball.radius <= 0) return 3
    //right wall
    else if (ball.position.x + ball.radius >= canvasWidth) return 2
    //left wall
    else if (ball.position.x - ball.radius <= 0) return 4
    else return 0
}

window.requestAnimationFrame(animate)