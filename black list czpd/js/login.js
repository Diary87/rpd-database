function login(){

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    const message =
    document.getElementById("message");

    // Создаём объект с пользователями
    const users = {
        "vortex": "mw2005",
        "ded": "mb211"
    };

    // Проверяем, есть ли такой пользователь и правильный ли пароль
    if(users[username] && users[username] === password){

        message.innerHTML =
        "ACCESS GRANTED, " + username.toUpperCase();

        message.style.color =
        "#7cff00";

        // Сохраняем кто зашёл
        localStorage.setItem("rpd_user", username);

        startLoading();

    } else {

        message.innerHTML =
        "ACCESS DENIED";

        message.style.color =
        "red";

    }

}

function startLoading(){

    const screen =
    document.getElementById("loadingScreen");

    const progress =
    document.getElementById("loadingProgress");

    const text =
    document.getElementById("loadingText");

    screen.style.display =
    "flex";

    let percent = 0;

    const steps = [

        "CONNECTING TO DATABASE...",
        "VERIFYING ACCESS...",
        "DECRYPTING FILES...",
        "OPENING BLACKLIST...",
        "LOADING CASE FILES..."
    ];

    let step = 0;

    const interval = setInterval(() => {

        percent += 4;

        progress.style.width =
        percent + "%";

        if(percent % 20 === 0 && step < steps.length){

            text.innerHTML =
            steps[step];

            step++;

        }

        if(percent >= 100){

            clearInterval(interval);

            setTimeout(() => {

                window.location.href =
                "rankings.html";

            }, 800);

        }

    }, 80);

}