let a = 0;
let b = 0;

function vote(party) {
    if (party === 'a') {
        a++;
        document.getElementById("aVotes").innerText = a;
    } else {
        b++;
        document.getElementById("bVotes").innerText = b;
    }
}