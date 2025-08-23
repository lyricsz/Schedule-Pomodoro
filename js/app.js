const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 500;
canvas.height = 500;

const {width, height} = canvas;

ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.font = "26pt Cursive";

class TimedStamp{
    constructor(){
        this.globalDate = new Date();
        this.pomodoroType = "Pomodoro Session"
        this.hour = this.globalDate.getHours();
        this.seconds = this.globalDate.getSeconds();
        this.minutes = this.globalDate.getMinutes();
        this.milliseconds = this.globalDate.getMilliseconds();
    }
    update(){
        this.globalDate = new Date();
        
        if ((this.minutes > 25 && this.minutes < 30) || (this.minutes > 55 && this.minutes < 60)){
            this.pomodoroType = "Pomodoro Break";
        } else {
            this.pomodoroType = "Pomodoro Session"
        }

        this.hour = this.globalDate.getHours();
        this.seconds = this.globalDate.getSeconds();
        this.minutes = this.globalDate.getMinutes();
        this.milliseconds = this.globalDate.getMilliseconds();
    }
    draw(){
        ctx.textAlign = "center";
        ctx.fillStyle = "#ff9999"
        ctx.fillText(this.pomodoroType, width / 2, height / 9.6);
        ctx.fillStyle = "#ff0000"
        ctx.fillText(this.pomodoroType, width / 2, height / 10);
        ctx.fillRect(width / 2 - width / 3, height / 8, width / 1.5, 2);

        ctx.textAlign = "left";
        ctx.fillStyle = "#a799ffff"
        ctx.fillText("Current Hour: " + this.hour, width / 9.6, height / 5);
        ctx.fillStyle = "#0011ffff"
        ctx.fillText("Current Hour: " + this.hour, width / 9.6, height / 5.1);

        ctx.fillStyle = "#a3ff99ff"
        ctx.fillText("Current Minutes: " + this.minutes, width / 9.6, height / 3.2);
        ctx.fillStyle = "#00ff2aff"
        ctx.fillText("Current Minutes: " + this.minutes, width / 9.6, height / 3.25);

        ctx.fillStyle = "#ffd699ff"
        ctx.fillText("Current Seconds: " + this.seconds, width / 9.6, height / 2.4);
        ctx.fillStyle = "#ff8400ff"
        ctx.fillText("Current Seconds: " + this.seconds, width / 9.6, height / 2.41);

        ctx.fillStyle = "#ffb199ff"
        ctx.fillText("Current Milliseconds: " + this.milliseconds, width / 9.6, height / 1.93);
        ctx.fillStyle = "#ff1500ff"
        ctx.fillText("Current Milliseconds: " + this.milliseconds, width / 9.6, height / 1.94);

        ctx.fillStyle = "#333333"
        ctx.fillRect(0, height / 1.1, width, 40);
        ctx.fillRect(0, height / 1.2, width, 30);


        ctx.beginPath()
        ctx.fillStyle = "#ffee0033";
        ctx.arc(width / 2, height / 2, 110, 0, Math.PI * 2);
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = "#ffffff44";
        ctx.arc(width / 2, height / 2, 100, 0, Math.PI * 2);
        ctx.fill()
        
        ctx.beginPath()
        ctx.strokeStyle = "#45aa4566"
        ctx.lineWidth = 6
        ctx.moveTo(width / 2, height / 2);
        ctx.lineTo(width / 2.4, height / 1.5)
        ctx.stroke()

        ctx.beginPath()
        ctx.strokeStyle = "#45aa4566"
        ctx.lineWidth = 6
        ctx.moveTo(width / 2, height / 2);
        ctx.lineTo(width / 2.7, height / 1.7);
        ctx.stroke();

        ctx.beginPath()
        ctx.strokeStyle = "#45aa4566"
        ctx.lineWidth = 3
        ctx.moveTo(width / 2, height / 2);
        ctx.lineTo(width / 1.8, height / 2.7);
        ctx.stroke();

        ctx.beginPath()
        ctx.fillStyle = "#ffffff55";
        ctx.arc(width / 2, height / 2, 10, 0, Math.PI * 2);
        ctx.fill()

    }
}

const timed = new TimedStamp()

function animate(){
    ctx.fillStyle = "#000000"

    ctx.fillRect(0, 0, width, height);

    
    timed.update();
    timed.draw();

    requestAnimationFrame(animate);
}

animate()