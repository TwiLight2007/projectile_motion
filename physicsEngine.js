const physicsEngine = {
    g: -9.81,

    resolveVector: (vector, angle) => {
        return {
            x: vector * Math.cos(angle),
            y: vector * Math.sin(angle)
        }
        //method returns the vector components in x and y
        //angle must be measured anticlockwise from +ve x-axis
    },
    getResultantVector: (vector) => {
        //this function takes vector components in x and y and returns the magnitude and direction of resultant vector
        return {
            magnitude: Math.sqrt(vector.x ** 2 + vector.y ** 2),
            direction: Math.atan(vector.y / vector.x)
        }
    },
    //kinematics
    //these equations all work on Euler integration so simulation becomes more inaccurate with time
    //thus, this simulations predictions should be taken with a grain of salt till better calculation models are applied
    calculateNewPosition: (METER_TO_PIXEL, currentPosition, currentVelocity, deltaTime) => {
        //in x there is no acceleration. delta x = x1 + vx * delta t. since x position increases linearly, euler integration won't introduce inaccuracy
        const newPosition = {
            x: 0,
            y: 0
        }
        const newPositionX = currentPosition.x + currentVelocity.x * deltaTime
        //y is trickier since there's acceleration due to weight. the change in y is not linear, but quadratic with time...euler integration leads to long-term inaccuracy here
        //equation: new y = old y + current velocity in y * delta time + 1/2 * g * delta time ** 2
        //all calculations are done in pixels and only ever changed to meters for user displaya
        const newPositionY = currentPosition.y + currentVelocity.y * deltaTime + (physicsEngine.g * METER_TO_PIXEL * deltaTime * deltaTime)/2
        newPosition.x = newPositionX
        newPosition.y = newPositionY
        return newPosition
    },
    calculateNewVelocity: (METER_TO_PIXEL, currentVelocity, deltaTime) => {
        return {
            x: currentVelocity.x,
            y: currentVelocity.y + physicsEngine.g * METER_TO_PIXEL * deltaTime
        }
    },
    handleBallWallCollision: (METER_TO_PIXEL, velocity, restitution, wall) => {
        let newVelocity, newVelocityX, newVelocityY
        switch (wall) {
            case 1:
            case 3:
                newVelocityX = velocity.x
                newVelocityY = - velocity.y * restitution
                break
            case 2:
            case 4:
                newVelocityX = - velocity.x * restitution
                newVelocityY = velocity.y
                break
            default:
                throw new Error(`Invalid value for wall argument. Value passed was ${wall} but wall can only be 1, 2, 3 or 4`)
        }

        return newVelocity = {
                x: newVelocityX,
                y: newVelocityY
        }
    }
}

export default physicsEngine