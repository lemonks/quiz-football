// --- NOTRE BASE DE DONNÉES DE QUESTIONS (Mise à jour avec la difficulté) ---
// --- NOTRE BASE DE DONNÉES DE QUESTIONS ---
// --- NOTRE BASE DE DONNÉES DE QUESTIONS (60 Questions) ---
const allQuestions = [
    // 🌍 COUPE DU MONDE - AMATEUR
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Qui a gagné en 2018 ?", answers: ["Brésil", "France", "Croatie", "Espagne"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Quel est le pays le plus titré ?", answers: ["Brésil", "France", "Italie", "Espagne"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Quel pays a perdu la finale en 2018 ?", answers: ["Belgique", "France", "Croatie", "Angleterre"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Laquelle de ces équipes n’était pas présente en 2022 ?", answers: ["Qatar", "Suisse", "Croatie", "Italie"], correct: 3 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Quel joueur a déjà mis un triplé en finale ?", answers: ["Mbappé", "Messi", "Maradona", "Di Stefano"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Quel joueur en a remporté 3 ?", answers: ["Rivaldo", "Pelé", "Maradona", "Iniesta"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Lequel de ces pays n’en a pas ?", answers: ["Uruguay", "Angleterre", "Belgique", "Espagne"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Quel pays s’est fait humilier 7-1 à domicile ?", answers: ["Luxembourg", "Australie", "Brésil", "Pérou"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Qui a fini meilleur joueur en 2014 ?", answers: ["Neuer", "Messi", "Higuain", "Sneider"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Amateur", question: "Qui a provoqué le pénalty argentin en finale en 2022 ?", answers: ["Di Maria", "Messi", "De Paul", "MacAllister"], correct: 0 },

    // 🌍 COUPE DU MONDE - PRO
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quel joueur n’a jamais marqué ni fait de passes décisives en phase finale ?", answers: ["Ronaldo", "Neuer", "Kolo Muani", "Pavard"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quel joueur Sud-Américain a marqué les esprits en 2014 ?", answers: ["Rodriguez", "Neymar", "Dybala", "Di Maria"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Qui a gagné en 2002 ?", answers: ["Italie", "Brésil", "Angleterre", "Espagne"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quel joueur détient le record de buts sur une édition ?", answers: ["Puskas", "Ronaldo Nazario", "Pelé", "Just Fontaine"], correct: 3 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Qui a marqué le troisième but français lors de la finale de 98 ?", answers: ["Zidane", "Petit", "Deschamps", "Domenech"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quelle équipe a remporté la troisième place en 2014 ?", answers: ["Brésil", "Colombie", "Pays-Bas", "Belgique"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quel pays a perdu le plus de finales sans remporter la compétition ?", answers: ["Pays-Bas", "Croatie", "Portugal", "URSS"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quelle sélection a pour surnom Les lions indomptables ?", answers: ["Maroc", "Sénégal", "Cameroun", "Botswana"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quel joueur a marqué un triplé contre l’Espagne en 2018 ?", answers: ["Ronaldo", "Kane", "Lewandowski", "Messi"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Pro", question: "Quel joueur s’est fait exclure dans chaque coupe du monde qu’il a disputé ?", answers: ["Suarez", "Zidane", "Ramos", "Maldini"], correct: 1 },

    // 🌍 COUPE DU MONDE - LÉGENDE
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quelle sélection est surnommée la Céleste ?", answers: ["Bolivie", "Uruguay", "Paraguay", "Pérou"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quelle nation était absente en 2018 ?", answers: ["Portugal", "Pays-Bas", "Suisse", "Australie"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quel célèbre joueur a subi une intoxication alimentaire avant une finale ?", answers: ["Müller", "Di Stefano", "Varane", "Ronaldo Nazario"], correct: 3 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quelle équipe a créé la surprise en finissant première du « groupe de la mort en 2014 » ?", answers: ["Russie", "Japon", "Costa Rica", "Suisse"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Qui a gagné en 2006 ?", answers: ["Brésil", "France", "Italie", "Espagne"], correct: 2 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quel est le plus petit pays à s’être qualifié pour un mondial ?", answers: ["Curaçao", "Saint-Marin", "Haïti", "Malte"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quel est le vrai nom du trophée ?", answers: ["Ilgrando", "Trophée Mondial", "Le Graal du football", "Coupe Jules Rimet"], correct: 3 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "A quoi fait référence le Miracle de Berne ?", answers: ["Le parcours de la Suisse en 1990", "La finale de 1954", "La défaite du Brésil en 2006", "Le premier triplé de Pelé"], correct: 1 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Lequel de ces pays a déjà participé à une coupe du monde ?", answers: ["Corée du Nord", "Inde", "Finlande", "Jordanie"], correct: 0 },
    { category: "Coupe du Monde", difficulty: "Légende", question: "Quel joueur a fini meilleur buteur en 2006 ?", answers: ["Zidane", "Trezeguet", "Klose", "Ronaldo Nazario"], correct: 2 },

    // 🏆 LIGUE DES CHAMPIONS - AMATEUR
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Quel club détient le record du nombre de victoires ?", answers: ["AC Milan", "Real Madrid", "Bayern Munich", "Liverpool"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Quel est le surnom du trophée de la Ligue des Champions ?", answers: ["Le Bouclier", "L'Hexagoal", "La Coupe aux grandes oreilles", "Le Ballon d'Or"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Qui est le meilleur buteur de l'histoire de la compétition ?", answers: ["Lionel Messi", "Robert Lewandowski", "Karim Benzema", "Cristiano Ronaldo"], correct: 3 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Quel club français a gagné la Ligue des Champions en 1993 ?", answers: ["Paris SG", "AS Monaco", "Olympique de Marseille", "Olympique Lyonnais"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "De quelle couleur est le maillot à domicile de la Juventus ?", answers: ["Rouge et Noir", "Bleu et Rouge", "Noir et Blanc", "Jaune et Noir"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Dans quelle ville joue le Bayern Munich ?", answers: ["Berlin", "Munich", "Dortmund", "Francfort"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Quel club anglais a remporté l'édition 2023 ?", answers: ["Chelsea", "Manchester United", "Arsenal", "Manchester City"], correct: 3 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Quel club évolue dans le stade mythique d'Anfield ?", answers: ["Liverpool", "Everton", "Chelsea", "Tottenham"], correct: 0 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Que représente le logo de la Ligue des Champions ?", answers: ["Un aigle", "Un ballon formé d'étoiles", "Une couronne", "Un lion"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Amateur", question: "Avec quel club Lionel Messi a-t-il remporté ses 4 Ligues des Champions ?", answers: ["Paris SG", "Inter Miami", "FC Barcelone", "Argentine"], correct: 2 },

    // 🏆 LIGUE DES CHAMPIONS - PRO
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quel joueur a remporté la compétition avec 3 clubs différents (Ajax, Real, Milan) ?", answers: ["Zlatan Ibrahimovic", "Clarence Seedorf", "Ronaldo", "Thierry Henry"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Dans quelle ville a eu lieu le célèbre 'Miracle' de 2005 (Liverpool vs Milan) ?", answers: ["Athènes", "Paris", "Istanbul", "Rome"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quel club français s'est incliné en finale face au Bayern en 2020 ?", answers: ["Monaco", "Marseille", "Lyon", "Paris SG"], correct: 3 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quel entraîneur a remporté le trophée avec le FC Porto puis l'Inter Milan ?", answers: ["Pep Guardiola", "Carlo Ancelotti", "José Mourinho", "Jürgen Klopp"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quel joueur détient le record de buts sur une seule saison (17 buts) ?", answers: ["Erling Haaland", "Cristiano Ronaldo", "Lionel Messi", "Ruud van Nistelrooy"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quelle équipe a remporté le trophée 3 fois de suite entre 2016 et 2018 ?", answers: ["FC Barcelone", "Bayern Munich", "Real Madrid", "Liverpool"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quel club londonien a perdu sa seule finale en 2006 face au Barça ?", answers: ["Chelsea", "Tottenham", "West Ham", "Arsenal"], correct: 3 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quel joueur a inscrit un retourné acrobatique incroyable en finale 2018 ?", answers: ["Gareth Bale", "Cristiano Ronaldo", "Karim Benzema", "Sadio Mané"], correct: 0 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Quelle équipe a renversé le Bayern Munich avec 2 buts dans le temps additionnel en 1999 ?", answers: ["Real Madrid", "Manchester United", "Juventus", "FC Barcelone"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Pro", question: "Qui a marqué le but de la victoire pour Chelsea en finale 2021 ?", answers: ["N'Golo Kanté", "Mason Mount", "Kai Havertz", "Timo Werner"], correct: 2 },

    // 🏆 LIGUE DES CHAMPIONS - LÉGENDE
    { category: "Ligue des Champions", difficulty: "Légende", question: "Quel club détient le triste record du nombre de finales perdues (7) ?", answers: ["Benfica", "Bayern Munich", "Atletico Madrid", "Juventus"], correct: 3 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Quel est le seul club écossais à avoir remporté la compétition (1967) ?", answers: ["Rangers", "Celtic Glasgow", "Aberdeen", "Hearts"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Qui est le joueur le plus capé de l'histoire de la compétition avec 183 matchs ?", answers: ["Iker Casillas", "Cristiano Ronaldo", "Xavi", "Lionel Messi"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Quel club a remporté la toute première édition en 1956 ?", answers: ["Stade de Reims", "AC Milan", "Real Madrid", "Eintracht Francfort"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Quel joueur détient le record du but le plus rapide (10 secondes) ?", answers: ["Roy Makaay", "Paolo Maldini", "Karim Benzema", "Alessandro Del Piero"], correct: 0 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Contre quel club l'Olympique de Marseille a-t-il gagné la finale de 1993 ?", answers: ["Étoile Rouge de Belgrade", "AC Milan", "FC Barcelone", "Juventus"], correct: 1 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Dans quelle ville Zidane a-t-il marqué sa célèbre volée en finale en 2002 ?", answers: ["Londres", "Paris", "Glasgow", "Madrid"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Quel club roumain a créé la sensation en remportant le trophée en 1986 ?", answers: ["Dinamo Bucarest", "CFR Cluj", "Steaua Bucarest", "Rapid Bucarest"], correct: 2 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Qui est le plus jeune buteur de l'histoire de la compétition (à 17 ans et 40 jours) ?", answers: ["Ansu Fati", "Bojan Krkic", "Pedri", "Jude Bellingham"], correct: 0 },
    { category: "Ligue des Champions", difficulty: "Légende", question: "Quel club anglais a réalisé l'exploit de gagner la coupe deux années de suite en 1979 et 1980 ?", answers: ["Aston Villa", "Nottingham Forest", "Leeds United", "Chelsea"], correct: 1 }
];
let selectedCategory = "";
let filteredQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let fautes = 0; 
let varUsed = false;

let completedQuizzes = JSON.parse(localStorage.getItem('footballQuizCompleted')) || {};
let qiFootball = parseInt(localStorage.getItem('footballQuizQI')) || 100;

// --- NOUVEAU : CALCUL DU RANG QI ---
function updateQIDisplay() {
    document.getElementById('qi-score').innerText = qiFootball;
    
    let rank = "Joueur amateur";
    if (qiFootball >= 300) rank = "Ballon d'Or 🏆";
    else if (qiFootball >= 250) rank = "Capitaine ©️";
    else if (qiFootball >= 200) rank = "Titulaire 👕";
    else if (qiFootball >= 150) rank = "Remplaçant dans un bon club 🪑";
    else if (qiFootball >= 120) rank = "Semi-pro 🏃";

    document.getElementById('qi-rank').innerText = rank;
}

// On met à jour l'affichage au démarrage
updateQIDisplay();

function chooseCategory(category) {
    selectedCategory = category;
    
    if (category === 'Ligue des Champions') document.body.style.backgroundImage = "url('images/ldc.jpg')";
    else if (category === 'Coupe du Monde') document.body.style.backgroundImage = "url('images/cdm.jpg')";
    else if (category === 'Ligue 1') document.body.style.backgroundImage = "url('images/ligue1.jpg')";
    else if (category === 'Premier League') document.body.style.backgroundImage = "url('images/pl.jpg')";
    else if (category === 'La Liga') document.body.style.backgroundImage = "url('images/liga.jpg')";
    else if (category === 'Serie A') document.body.style.backgroundImage = "url('images/seriea.jpg')";
    else if (category === 'Bundesliga') document.body.style.backgroundImage = "url('images/bundesliga.jpg')";
    else document.body.style.backgroundImage = "url('images/fond.jpg')";
    
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('difficulty-screen').classList.remove('hidden');
    document.getElementById('selected-theme-display').innerText = `Thème : ${category}`;

    const btnAmateur = document.getElementById('btn-amateur');
    const btnPro = document.getElementById('btn-pro');
    const btnLegende = document.getElementById('btn-legende');

    btnAmateur.innerText = "🟢 Amateur";
    btnAmateur.disabled = false;
    btnPro.innerHTML = "🔒 Pro (Bloqué)";
    btnPro.disabled = true;
    btnLegende.innerHTML = "🔒 Légende (Bloqué)";
    btnLegende.disabled = true;

    if (completedQuizzes[`${category}-Amateur`]) {
        btnAmateur.innerText = "🟢 Amateur ✅";
        btnPro.disabled = false;
        btnPro.innerHTML = "🟠 Pro";
    }
    if (completedQuizzes[`${category}-Pro`]) {
        btnPro.innerHTML = "🟠 Pro ✅";
        btnLegende.disabled = false;
        btnLegende.innerHTML = "🔴 Légende";
    }
    if (completedQuizzes[`${category}-Légende`]) {
        btnLegende.innerHTML = "🔴 Légende ✅";
    }
}

function startQuiz(difficulty) {
    let questionsByCategory = (selectedCategory === 'Toutes') ? [...allQuestions] : allQuestions.filter(q => q.category === selectedCategory);
    filteredQuestions = questionsByCategory.filter(q => q.difficulty === difficulty);

    if (filteredQuestions.length === 0) {
        alert("Oups ! Pas encore de questions pour ce thème avec cette difficulté. Essaye autre chose !");
        return; 
    }

    filteredQuestions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0; score = 0; fautes = 0; varUsed = false;
    
    document.getElementById('score-display').innerText = `Score : 0`;
    document.getElementById('card-status').innerText = '🟩';
    document.getElementById('btn-var').disabled = false;
    document.getElementById('btn-var').innerText = "📺 Demander la VAR";

    // On cache le menu global (Pub + QI) pendant qu'on joue pour gagner de la place
    document.getElementById('global-header').classList.add('hidden');
    document.getElementById('difficulty-screen').classList.add('hidden');
    document.getElementById('question-screen').classList.remove('hidden');
    
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById('time').innerText = timeLeft;

    document.getElementById('progress-bar').style.width = `${(currentQuestionIndex / filteredQuestions.length) * 100}%`;

    const currentQuestion = filteredQuestions[currentQuestionIndex];
    document.getElementById('question-text').innerText = currentQuestion.question;
    document.getElementById('category-display').innerText = `${currentQuestion.category} (${currentQuestion.difficulty})`;
    
    const answersContainer = document.getElementById('answers-container');
    answersContainer.innerHTML = ''; 

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.classList.add('btn', 'answer-btn'); 
        button.onclick = () => selectAnswer(index, button);
        answersContainer.appendChild(button);
    });

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('time').innerText = timeLeft;
        if (timeLeft <= 0) { clearInterval(timer); selectAnswer(-1, null); }
    }, 1000);
}

function useVAR() {
    if (varUsed) return; 
    varUsed = true;
    document.getElementById('btn-var').disabled = true;
    document.getElementById('btn-var').innerText = "📺 VAR utilisée";
    
    const currentQuestion = filteredQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    
    let wrongIndices = [];
    for (let i = 0; i < currentQuestion.answers.length; i++) {
        if (i !== currentQuestion.correct) wrongIndices.push(i);
    }
    wrongIndices.sort(() => Math.random() - 0.5);
    buttons[wrongIndices[0]].style.visibility = 'hidden';
    buttons[wrongIndices[1]].style.visibility = 'hidden';
}

function selectAnswer(selectedIndex, selectedButton) {
    clearInterval(timer);
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => btn.disabled = true);
    buttons.forEach(btn => btn.style.visibility = 'visible');

    let isGameOver = false;

    if (selectedIndex === filteredQuestions[currentQuestionIndex].correct) {
        if (selectedButton) selectedButton.classList.add('correct');
        score++;
        document.getElementById('score-display').innerText = `Score : ${score}`;
    } else {
        if (selectedButton) selectedButton.classList.add('wrong');
        buttons[filteredQuestions[currentQuestionIndex].correct].classList.add('correct'); 
        
        fautes++;
        if (fautes === 1) document.getElementById('card-status').innerText = '🟨'; 
        else if (fautes === 2) { document.getElementById('card-status').innerText = '🟥'; isGameOver = true; }
    }

    setTimeout(() => {
        if (isGameOver) showEndScreen("red-card");
        else {
            currentQuestionIndex++;
            if (currentQuestionIndex < filteredQuestions.length) loadQuestion();
            else showEndScreen("finish");
        }
    }, 2000); 
}

function showEndScreen(reason) {
    document.getElementById('question-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.remove('hidden');
    
    const endTitle = document.getElementById('end-title');
    const endMessage = document.getElementById('end-message');
    
    if (reason === "red-card") {
        endTitle.innerText = "🟥 CARTON ROUGE ! 🟥";
        endTitle.style.color = "#e74c3c";
        endMessage.innerHTML = `Tu as fait deux fautes, tu es expulsé ! <br><br> Score final : <strong>${score}</strong> bonnes réponses.`;
        document.getElementById('progress-bar').style.backgroundColor = "#e74c3c"; 
    } else {
        endTitle.innerText = "Coup de sifflet final ! 🏁";
        endTitle.style.color = "#27ae60";
        endMessage.innerHTML = `Match terminé !<br>Ton score : <strong>${score}</strong> / ${filteredQuestions.length}`;
        document.getElementById('progress-bar').style.backgroundColor = "#27ae60";
        document.getElementById('progress-bar').style.width = `100%`;

        let currentDifficulty = filteredQuestions[0].difficulty;
        let requiredScore = Math.ceil(filteredQuestions.length / 2);
        
        if (score >= requiredScore) {
            if (!completedQuizzes[`${selectedCategory}-${currentDifficulty}`]) {
                let qiGained = (currentDifficulty === 'Amateur') ? 5 : (currentDifficulty === 'Pro') ? 10 : 20;
                qiFootball += qiGained;
                localStorage.setItem('footballQuizQI', qiFootball);
                
                // On met à jour l'affichage direct
                updateQIDisplay(); 
                
                endMessage.innerHTML += `<br><br>📈 <strong>+${qiGained} points de QI Football !</strong>`;
            }
            
            completedQuizzes[`${selectedCategory}-${currentDifficulty}`] = true;
            localStorage.setItem('footballQuizCompleted', JSON.stringify(completedQuizzes));
            endMessage.innerHTML += `<br><br>✅ <strong>Niveau validé ! Bien joué !</strong> ✅`;
            
            launchBalloons();
            
        } else {
            endMessage.innerHTML += `<br><br>❌ <em>Il te faut au moins la moyenne pour valider ce niveau et débloquer le suivant.</em>`;
        }
    }
}

function launchBalloons() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const balloon = document.createElement('div');
            balloon.innerText = '⚽';
            balloon.classList.add('football-balloon');
            balloon.style.left = Math.random() * 90 + 'vw';
            balloon.style.animationDuration = (Math.random() * 3 + 3) + 's';
            
            balloon.onclick = function() {
                this.innerText = '💥';
                this.classList.add('balloon-pop');
            };
            
            document.body.appendChild(balloon);
            setTimeout(() => { balloon.remove(); }, 6000);
        }, i * 150);
    }
}