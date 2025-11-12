function rankUpElo(level, isWin) {
    if (isWin = false) {
        return()
    }
    else {
        return(level + 20)
    }
}
console.log(rankUpElo(10, false)); 
console.log(rankUpElo(5, true));