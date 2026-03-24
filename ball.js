let id = 1

class Ball {
    constructor({ position, radius, velocity, angle, color, wallRestitution = 1 }) {
        this.position = position
        this.radius = radius
        this.velocity = velocity
        this.angle = angle
        this.color = color
        this.wallRestitution = wallRestitution
        this.id = id
        id++ //increment id for next ball
    }
}

export default Ball