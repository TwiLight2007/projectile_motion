const Renderer = {
    render: (ctx, balls) => {
        for (let i = 0; i < balls.length; i++) {
            ctx.beginPath()
            ctx.fillStyle = balls[i].color
            ctx.arc(balls[i].position.x, balls[i].position.y, balls[i].radius, 0, 2 * Math.PI)
            ctx.fill()
        }
    }
}

export default Renderer