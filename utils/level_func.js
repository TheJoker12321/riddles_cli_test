function sort_by_level(riddleObj) {
    const levels = ["EASY", "MEDIUM", "HARD"]
    const new_riddle = []
    for (const level of levels) {
        for (const riddle of riddleObj) {
            if (riddle.difficult === level) {
                new_riddle.push(riddle)
            }
        }
    }
    return new_riddle
}

function riddle_by_level(riddleObjSorted, choose) {
    if (choose === "HARD") {
        return riddleObjSorted
    }
    const riddle_by_choose = []
    for (const riddle of riddleObjSorted) {
        if (choose === "EASY" && riddle.difficult === "EASY") {
            riddle_by_choose.push(riddle)
        } else if (choose === "MEDIUM" && (riddle.difficult === "EASY" || riddle.difficult === "MEDIUM")) {
            riddle_by_choose.push(riddle)
        }
    }
    return riddle_by_choose
}

export {
    sort_by_level,
    riddle_by_level
}