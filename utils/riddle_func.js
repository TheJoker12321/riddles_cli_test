import readline from 'readline-sync'

function askRiddle(riddleObj) {
    console.log(`name riddle: ${riddleObj.name}`);
    console.log(`description: ${riddleObj.taskDescription}`);
    if ("choices" in riddleObj) {
        console.log(`your option: ${riddleObj.choices}`);
    }
    let flag = true
    while (flag) {
        let result = readline.question("print your result: ")
        if (!("choices" in riddleObj)) {
            if (result === riddleObj.correctAnswer) {
                console.log("right answer!");
                flag = false
            } else {
                console.log("wrong answer try again");
            }
        } else {
            if (result === riddleObj.choices[Number(riddleObj.correctAnswer)]) {
                console.log("right answer!");
                flag = false
            } else {
                console.log("wrong answer try again");
            }
        }
    }
}


function measureSolveTime(func) {
    const start_time = Date.now()
    func()
    const end_time = Date.now()
    return Math.floor((end_time - start_time) / 1000)
}

export {
    askRiddle,
    measureSolveTime,
    readline
}


