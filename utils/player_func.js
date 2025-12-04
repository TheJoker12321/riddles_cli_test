function create_player(name) {
    return {
        name: name,
        times: []
    }
}

function addSolveTime(player, seconds) {
    player["times"].push(seconds)
}

function showState(player) {
    let sum_seconds = 0
    for (const second of player.times) {
        sum_seconds += second 
    }
    console.log(`Total seconds: ${sum_seconds}`);
    console.log(`The average seconds per riddle is: ${sum_seconds / player.times.length}`);
    
}

export {create_player,
        addSolveTime,
        showState
}

