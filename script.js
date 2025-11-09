window.onload = app

function rect(x, y, width, height, color) {
    return {
        x,
        y,
        width,
        height,
        color,
        contains(mx, my) {
            return mx >= this.x && mx <= this.x + this.width &&
                my >= this.y && my <= this.y + this.height
        }
    }
}

function circle(x, y, radius, startAngle, endAngle, color) {
    return {
        x,
        y,
        radius,
        startAngle,
        endAngle,
        color,
        contains(mx, my) {
            const dx = mx - this.x
            const dy = my - this.y
            return Math.sqrt(dx * dx + dy * dy) <= this.radius
        }
    }
}

function colors() {
    const letras = '0123456789ABCDEF'
    // 
    let cor = '#'
    for (let i = 0; i < 6; i++) {
        cor += letras[Math.floor(Math.random() * 16)]
    }
    // 
    return cor
}

const rect1 = {
    ...rect(50, 50, 100, 80, '#333'),
    draw(ctx) {
        ctx.fillStyle = this.color
        ctx.fillRect(this.x, this.y, this.width, this.height)
    },
    update(ctx) {
        if (this.x < rect2.x) {
            this.x += 1
        }
        if (this.y < rect2.y) {
            this.y += 1
        }
        // 
        if (this.x >= rect2.x && this.y >= rect2.y) {
            this.width = 150
            this.height = 150
            rect2.width = 150
            rect2.height = 150
        }
        // 
        this.draw(ctx)
    }
}

const rect2 = {
    ...rect(500, 300, 100, 80, 'red'),
    draw(ctx) {
        ctx.strokeStyle = this.color
        ctx.lineWidth = 3
        ctx.strokeRect(this.x, this.y, this.width, this.height)
    }
}

const circle1 = {
    ...circle(250, 90, 40, 0, Math.PI * 2, 'orange'),
    draw(ctx) {
        ctx.beginPath()
        ctx.fillStyle = this.color
        ctx.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle)
        ctx.fill()
    },
    update(ctx) {
        if (this.x < circle2.x) {
            this.x += 1
        }
        if (this.y < circle2.y) {
            this.y += 1
        }
        // 
        if (this.x >= circle2.x && this.y >= circle2.y) {
            this.radius = 60
            circle2.radius = 60
        }
        // 
        this.draw(ctx)
    }
}

const circle2 = {
    ...circle(300, 500, 40, 0, Math.PI * 2, 'red'),
    draw(ctx) {
        ctx.beginPath()
        ctx.strokeStyle = this.color
        ctx.lineWidth = 4
        ctx.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle)
        ctx.stroke()
    }
}

function app() {
    const canvas = document.getElementById('canvas')
    const ctx = canvas.getContext('2d')

    rect1.draw(ctx)
    rect2.draw(ctx)
    circle1.draw(ctx)
    circle2.draw(ctx)

    canvas.addEventListener('click', e => {
        const _rect = canvas.getBoundingClientRect()
        const _mx = e.clientX - _rect.left
        const _my = e.clientY - _rect.top

        if (rect1.contains(_mx, _my)) {
            rect1.color = colors()
        }

        if (circle1.contains(_mx, _my)) {
            circle1.color = colors()
        }
    })

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        // 
        rect1.update(ctx)
        rect2.draw(ctx)
        circle1.update(ctx)
        circle2.draw(ctx)
        // 
        requestAnimationFrame(update)
    }

    update()
}