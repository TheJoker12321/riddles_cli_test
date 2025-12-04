import {create_player,
        addSolveTime,
        showState} from './utils/player_func.js'

import {askRiddle,
        measureSolveTime,
        readline} from './utils/riddle_func.js'

import {riddle1,
        riddle2,
        riddle3,
        riddle4,
        riddle5} from './riddles/riddles.js'


const riddle = [riddle1, riddle2, riddle3, riddle4, riddle5]


function play() {
    console.log(`_____________WELCOME_____________`);
    const name_player = readline.question("what is your name? ")
    let player = create_player(name_player)
    for (let i = 0; i < riddle.length; i ++) {
        let seconde = measureSolveTime(() => askRiddle(riddle[i]))
        addSolveTime(player, seconde)
        console.log("-------------------------------------");
        
    }
    showState(player)
}


play()