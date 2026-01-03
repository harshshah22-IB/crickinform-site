
let votes = { India: 0, Australia: 0, England: 0 };

function vote(team) {
    votes[team]++;
    document.getElementById('result').textContent = `Votes: India: ${votes.India}, Australia: ${votes.Australia}, England: ${votes.England}`;
}