function showPortfolio() {
    document.getElementById('coverPage').style.display = 'none';
    document.getElementById('mainPage').classList.add('active');
    window.scrollTo(0, 0);
}

function showCover() {
    document.getElementById('mainPage').classList.remove('active');
    document.getElementById('coverPage').style.display = 'block';
    window.scrollTo(0, 0);
}