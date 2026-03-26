import physicsEngine from "./physicsEngine.js"

let id = 1

class Ball {
    constructor({ position, radius, color, mass = 1, resultantVelocity = 0, angle = 0, velocity = {x: 0, y: 0}, wallRestitution = 1 }) {
        this.position = position
        this.radius = radius
        this.mass = mass

        //user need only provide either resultantVelocity AND angle OR velocity ONLY
        //in the case that user provides both, velocity will be overwritten
        if (resultantVelocity !== 0 || angle !== 0) {
            this.resultantVelocity = resultantVelocity
            this.angle = angle
            this.velocity = physicsEngine.resolveVector(resultantVelocity, angle)
        }
        else {
            this.velocity = velocity
            let { magnitude, direction } = physicsEngine.getResultantVector(velocity)
            this.resultantVelocity = magnitude
            this.angle = direction
        }

        this.angle = angle
        this.color = color
        this.wallRestitution = wallRestitution
        this.id = id
        id++ //increment id for next ball
    }
}

export default Ball