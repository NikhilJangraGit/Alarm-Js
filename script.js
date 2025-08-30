setInterval(()=>{
    let date = new Date();
let hours = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();
let ampm = hours >= 12 ? 'PM' : 'AM';
hours = hours % 12;
hours = hours ? hours : 12; // the hour '0' should be '12'
hours = hours < 10 ? '0' + hours : hours;
minutes = minutes < 10 ? '0' + minutes : minutes;
seconds = seconds < 10 ? '0' + seconds : seconds;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;
document.getElementById("am-pm").innerText = ampm;
}, 1000); // Clock

let alarmInterval = null;
let alarmSound = document.getElementById("alarm-sound");
let stopBtn = document.getElementById("stop-btn");

function setAlarm() {
    let alarmHour = parseInt(document.getElementById("hour-select").value, 10);
    let alarmMinute = parseInt(document.getElementById("minute-select").value, 10);
    let alarmPeriod = document.getElementById("period-select").value;
    alarmMinute = alarmMinute < 10 ? '0' + alarmMinute : alarmMinute;

    if (!isNaN(alarmHour) && !isNaN(alarmMinute)) {
        if (alarmInterval) clearInterval(alarmInterval);
        document.getElementById("alarm-time").innerText = `${alarmHour} : ${alarmMinute} ${alarmPeriod}`;
        document.getElementById("alarm-status").innerText = "Active";
        document.getElementById("alarm-status").classList.add("active");
        document.getElementById("alarm-status").classList.remove("inactive");
        alarmInterval = setInterval(() => {
            let now = new Date();
            let currentHour = now.getHours();
            let currentMinute = now.getMinutes();
            let currentSecond = now.getSeconds();

            let currentPeriod = currentHour >= 12 ? "PM" : "AM";
            currentHour = currentHour % 12;
            currentHour = currentHour ? currentHour : 12;

            if (
                currentHour === alarmHour &&
                currentMinute === alarmMinute &&
                currentPeriod === alarmPeriod &&
                currentSecond === 0
            ) {
                alarmSound.play();
                stopBtn.style.display = "inline-block"; // Show stop button
                clearInterval(alarmInterval);
            }
        }, 1000);
    }
}
alarmSound.addEventListener("ended", () => {
    document.getElementById("alarm-time").innerText = "00:00";
    document.getElementById("alarm-status").innerText = "Inactive";
    document.getElementById("alarm-status").classList.remove("active");
    document.getElementById("alarm-status").classList.add("inactive");
    alarmSound.currentTime = 0;
    stopBtn.style.display = "none";
});

function stopAlarm() {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    stopBtn.style.display = "none";
    document.getElementById("alarm-time").innerText = "00:00";
    document.getElementById("alarm-status").innerText = "Inactive";
    document.getElementById("alarm-status").classList.remove("active");
    document.getElementById("alarm-status").classList.add("inactive");
}