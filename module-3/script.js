(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1: {
			title: "Tomodensitométrie (Scanner) du système nerveux central",
			paragraphs: [

				"[1] La tomodensitométrie, également appelée scanner ou TDM, est une technique d’imagerie médicale utilisant les rayons X pour produire des images en coupes du corps humain. Elle permet d’obtenir des images détaillées des structures internes.",

				"[2] Le scanner est devenu un examen essentiel dans l’exploration du système nerveux central. Il est particulièrement utile dans les situations d’urgence, notamment lors des traumatismes crâniens.",

				"[3] Grâce aux coupes fines et aux reconstructions multiplanaires, le scanner permet une excellente visualisation des structures osseuses du crâne et de la colonne vertébrale.",

				"[4] Il permet également d’explorer le parenchyme cérébral et de détecter rapidement certaines pathologies comme les hémorragies intracrâniennes, les hématomes ou les fractures.",

				"[5] Le scanner est souvent l’examen de première intention dans l’évaluation des patients présentant un traumatisme crânien ou un déficit neurologique aigu.",

				"[6] Il existe différents types d’acquisition en tomodensitométrie. Les plus utilisés sont l’acquisition séquentielle et l’acquisition hélicoïdale.",

				"[7] Les reconstructions bidimensionnelles et tridimensionnelles permettent une analyse plus précise des lésions et facilitent la planification de certaines interventions chirurgicales.",

				"[8] Le scanner présente plusieurs avantages : rapidité d’exécution, large disponibilité et excellente résolution pour l’étude des structures osseuses.",

				"[9] Cependant, il présente aussi certaines limites. L’exposition aux rayons X constitue un risque potentiel et la visualisation des tissus mous est moins précise que celle obtenue avec l’IRM.",

				"[10] Malgré ces limites, la tomodensitométrie reste un outil indispensable dans la prise en charge des urgences neurologiques et dans l’évaluation de nombreuses pathologies cérébrales."
			]
		}
	};

	const vocabList = [

		{
			term: "tomodensitométrie",
			definition: "technique d’imagerie médicale appelée scanner utilisant les rayons X en coupes"
		},
		{
			term: "scanner",
			definition: "appareil permettant de réaliser une tomodensitométrie"
		},
		{
			term: "coupe tomographique",
			definition: "image en section transversale du corps"
		},
		{
			term: "parenchyme cérébral",
			definition: "tissu fonctionnel du cerveau"
		},
		{
			term: "traumatisme crânien",
			definition: "lésion du crâne ou du cerveau provoquée par un choc"
		},
		{
			term: "hémorragie intracrânienne",
			definition: "saignement à l’intérieur du crâne"
		},
		{
			term: "hématome",
			definition: "accumulation de sang en dehors des vaisseaux"
		},
		{
			term: "acquisition hélicoïdale",
			definition: "technique de scanner permettant une acquisition continue des images"
		},
		{
			term: "reconstruction 3D",
			definition: "représentation tridimensionnelle obtenue à partir des images scanner"
		},
		{
			term: "résolution osseuse",
			definition: "capacité à visualiser précisément les structures osseuses"
		},
		{
			term: "déficit neurologique",
			definition: "altération d’une fonction du système nerveux"
		},
		{
			term: "examen de première intention",
			definition: "premier examen réalisé pour orienter le diagnostic"
		}
	];

	const exercises = [

		{
			type: "preview",
			readingId: "r1",
			label: "A. Avant la lecture, écrivez deux questions auxquelles le texte pourrait répondre.",
			numberOfFields: 2,
			rows: 2
		},
		
		{
			type: "vocabMatch",
			readingId: "r1",
			items: (() => {
				const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j','k','l'];
				const shuffled = [...letters];

				for (let i = shuffled.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1));
					[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
				}

				return vocabList.map((v, index) => ({
					term: v.term,
					definition: v.definition,
					correct: shuffled[index]
				}));

			})()
		},
		
		{
			type: "mcq",
			question: "1. Quelle technologie est utilisée par le scanner ?",
			options: [
				"Ultrasons",
				"Rayons X",
				"Champ magnétique",
				"Ondes radio"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Dans quelle situation le scanner est-il particulièrement utilisé ?",
			options: [
				"Consultation dentaire",
				"Urgence neurologique",
				"Examen dermatologique",
				"Examen ophtalmologique"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "3. Quel est l’un des principaux avantages du scanner ?",
			options: [
				"Absence totale de rayonnement",
				"Examen très lent",
				"Rapidité d’exécution",
				"Aucune image en coupe"
			],
			correctIndex: 2
		},
		
		{
			type: "truefalse",
			statements: [
				"1. La tomodensitométrie utilise les rayons X.",
				"2. Le scanner est souvent utilisé dans les traumatismes crâniens.",
				"3. Le scanner ne peut pas montrer les fractures.",
				"4. L’IRM visualise mieux les tissus mous que le scanner."
			],
			answers: [true, true, false, true]
		},
		
		{
			type: "bankFill",

			wordBank: vocabList.map(v => v.term),

			items: [
				"La __________ est aussi appelée scanner.",
				"Le __________ permet de réaliser la tomodensitométrie.",
				"Une __________ correspond à une image en coupe du corps.",
				"Le __________ est le tissu fonctionnel du cerveau.",
				"Un __________ correspond à une lésion du crâne ou du cerveau.",
				"Une __________ est un saignement dans le crâne.",
				"Un __________ correspond à une accumulation de sang.",
				"L’__________ permet une acquisition continue des images.",
				"La __________ permet d’obtenir une image tridimensionnelle.",
				"Un __________ correspond à une altération des fonctions nerveuses."
			],

			correctWords: [
				"tomodensitométrie",
				"scanner",
				"coupe tomographique",
				"parenchyme cérébral",
				"traumatisme crânien",
				"hémorragie intracrânienne",
				"hématome",
				"acquisition hélicoïdale",
				"reconstruction 3D",
				"déficit neurologique"
			]
		},
		
		{
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce que la tomodensitométrie ?",
				"2. Citez deux avantages du scanner.",
				"3. Dans quelles situations le scanner est-il souvent utilisé en neurologie ?"
			],

			sampleAnswers: [
				"Technique d’imagerie médicale utilisant les rayons X pour produire des images en coupe du corps.",
				"Rapidité d’exécution, disponibilité, excellente visualisation des structures osseuses.",
				"Traumatismes crâniens, suspicion d’hémorragie intracrânienne, urgences neurologiques."
			]
		}

	];

    // ------------------------------------------------------------
    //  R E N D E R   (data driven) – unchanged from template
    // ------------------------------------------------------------
    const container = document.getElementById('dynamicExercises');
    const answerDiv = document.getElementById('answerKeyDisplay');

    answerDiv.classList.remove('answer-panel');
    answerDiv.classList.add('answer-key-panel');

    function renderAll() {
        container.innerHTML = '';

        // Add reading passage
        const readingDiv = document.createElement('div');
        readingDiv.className = 'reading-box';
        readingDiv.innerHTML = `<h3> ${readingPassages.r1.title}</h3>${readingPassages.r1.paragraphs.map(p => `<p>${p}</p>`).join('')}`;
        container.appendChild(readingDiv);

        exercises.forEach((ex, idx) => {
            const card = document.createElement('div');
            card.className = 'exercise-card';

            // PREVIEW
            if (ex.type === 'preview') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">PREVIEW</span><span class="ex-title">${ex.label}</span></div>`;
                for (let i = 0; i < ex.numberOfFields; i++) {
                    let ta = document.createElement('textarea');
                    ta.rows = ex.rows;
                    ta.style.width = '100%';
                    ta.style.marginBottom = '10px';
                    ta.style.borderRadius = '10px';
                    ta.style.padding = '10px';
                    card.appendChild(ta);
                }
            }
            // VOCAB MATCH
            else if (ex.type === 'vocabMatch') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">VOCAB MATCH</span><span class="ex-title">B. Match each word to the correct definition (write the letter a‑l)</span></div>`;
                
                const defMap = {};
                ex.items.forEach(item => { defMap[item.correct] = item.definition; });
                
                const letters = Object.keys(defMap).sort();
                const defPanel = document.createElement('div');
                defPanel.className = 'definitions-panel';
                letters.forEach(letter => {
                    const span = document.createElement('span');
                    span.className = 'def-item';
                    span.innerHTML = `<span class="def-letter">${letter.toUpperCase()}.</span> ${defMap[letter]}`;
                    defPanel.appendChild(span);
                });
                card.appendChild(defPanel);

                const table = document.createElement('table');
                table.className = 'matching';
                let tbody = '';
                ex.items.forEach((item, i) => {
                    tbody += `<tr><td>${i+1}. ${item.term}</td><td>____ <input type="text" class="match-input" placeholder="letter" maxlength="1"></td></tr>`;
                });
                table.innerHTML = tbody;
                card.appendChild(table);
            }
            // MCQ
            else if (ex.type === 'mcq') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">MULTIPLE CHOICE</span></div><p><strong>${ex.question}</strong></p><div class="choices-row"></div>`;
                let row = card.querySelector('.choices-row');
                ex.options.forEach((opt, optIdx) => {
                    let letter = String.fromCharCode(65 + optIdx);
                    let label = document.createElement('label');
                    label.className = 'radio-option';
                    label.innerHTML = `<input type="radio" name="mcq_${idx}_${optIdx}" value="${optIdx}"> ${letter}. ${opt}`;
                    row.appendChild(label);
                });
            }
            // TRUE/FALSE
            else if (ex.type === 'truefalse') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">TRUE / FALSE</span></div>`;
                ex.statements.forEach((stmt, sIdx) => {
                    let div = document.createElement('div');
                    div.style.margin = '10px 0';
                    div.innerHTML = `${stmt} <br> <label class="tf-option"><input type="radio" name="tf_${idx}_${sIdx}" value="T"> T</label> <label class="tf-option"><input type="radio" name="tf_${idx}_${sIdx}" value="F"> F</label>`;
                    card.appendChild(div);
                });
            }
            // MAIN IDEA MATCH
            else if (ex.type === 'mainIdeaMatch') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">MAIN IDEA MATCH</span><span class="ex-title">Write paragraph number (1‑10)</span></div>`;
                ex.headings.forEach((head, hidx) => {
                    let div = document.createElement('div');
                    div.style.margin = '10px 0';
                    div.innerHTML = `${head} → <input type="text" style="width:50px;" placeholder="">`;
                    card.appendChild(div);
                });
            }
            // SHORT ANSWER
            else if (ex.type === 'shortAnswer') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">SHORT ANSWER</span></div>`;
                ex.questions.forEach((q, qIdx) => {
                    let div = document.createElement('div');
                    div.className = 'short-answer-box';
                    div.innerHTML = `<p><strong>${q}</strong></p><textarea rows="2" style="width:100%;"></textarea>`;
                    card.appendChild(div);
                });
            }
            // BANK FILL
            else if (ex.type === 'bankFill') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">VOCABULARY IN CONTEXT</span></div><div class="word-bank">📦 ${ex.wordBank.join(' · ')}</div>`;
                ex.items.forEach((sent, sIdx) => {
                    let div = document.createElement('div');
                    div.className = 'fill-item';
                    div.innerHTML = `${sent} <input type="text" style="flex:1;">`;
                    card.appendChild(div);
                });
            }
            // PARAGRAPH RESPONSE
            else if (ex.type === 'paragraphResponse') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">WRITTEN RESPONSE</span></div><p style="white-space:pre-wrap;">${ex.prompt}</p><textarea rows="${ex.rows||6}" style="width:100%;"></textarea>`;
            }
            container.appendChild(card);
        });
    }

    // --- clear all inputs ---
    function clearAll() {
        document.querySelectorAll('input, textarea').forEach(el => {
            if (el.type !== 'button' && el.type !== 'submit') {
                if (el.type === 'radio' || el.type === 'checkbox') el.checked = false;
                else el.value = '';
            }
        });
    }

    // --- generate structured answer key HTML from exercises data ---
    function generateAnswerKeyHTML() {
        let html = `<h3>📋 ANSWER KEY</h3>`;

        exercises.forEach((ex, idx) => {
			if (ex.type === 'preview') {
				html += `<div class="key-section"><h4>🔹 A. Questions de prélecture</h4>`;
				html += `<div class="key-item"><strong>1.</strong> Pourquoi le scanner est-il souvent utilisé dans les situations d’urgence neurologique ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Quels types de lésions cérébrales peuvent être détectés grâce au scanner ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées à la tomodensitométrie.)</p>`;
				html += `</div>`;
			}
            else if (ex.type === 'vocabMatch') {
                html += `<div class="key-section"><h4>🔸 B. Vocabulary match</h4><table>`;
                ex.items.forEach((item, i) => {
                    html += `<tr><td>${i+1}. ${item.term}</td><td><strong>${item.correct}</strong> (${item.definition})</td></tr>`;
                });
                html += `</table></div>`;
            }
            else if (ex.type === 'mcq') {
                html += `<div class="key-section"><h4>🔹 Multiple choice</h4>`;
                html += `<div class="key-item"><strong>${ex.question}</strong> → ${String.fromCharCode(65+ex.correctIndex)}. ${ex.options[ex.correctIndex]}</div>`;
                html += `</div>`;
            }
            else if (ex.type === 'truefalse') {
                html += `<div class="key-section"><h4>🔸 True / False</h4><table>`;
                ex.statements.forEach((stmt, i) => {
                    let answer = ex.answers[i] ? 'T' : 'F';
                    html += `<tr><td>${stmt}</td><td><strong>${answer}</strong></td></tr>`;
                });
                html += `</table></div>`;
            }
            else if (ex.type === 'mainIdeaMatch') {
                html += `<div class="key-section"><h4>🔹 Main idea match</h4>`;
                ex.headings.forEach((head, hidx) => {
                    let paraNum = ex.correctParagraphNumbers[hidx];
                    html += `<div class="key-item"><strong>${head}</strong> → Paragraph ${paraNum}</div>`;
                });
                html += `</div>`;
            }
            else if (ex.type === 'shortAnswer') {
                html += `<div class="key-section"><h4>🔸 Short answer (sample)</h4>`;
                ex.questions.forEach((q, qIdx) => {
                    html += `<div class="key-item"><strong>Q${qIdx+1}:</strong> ${ex.sampleAnswers[qIdx]}</div>`;
                });
                html += `<p class="key-note">(Answers should be in full sentences; these are possible responses.)</p>`;
                html += `</div>`;
            }
            else if (ex.type === 'bankFill') {
                html += `<div class="key-section"><h4>🔹 Vocabulary in context</h4>`;
                ex.items.forEach((sent, i) => {
                    html += `<div class="key-item"><strong>${15+i}.</strong> ${sent} → <strong>${ex.correctWords[i]}</strong></div>`;
                });
                html += `</div>`;
            }
            else if (ex.type === 'paragraphResponse') {
                html += `<div class="key-section"><h4>🔹 Written response (sample with vocabulary)</h4>`;
                html += `<div class="key-item" style="display:block; border-bottom:none;">${ex.sampleAnswer}</div>`;
                html += `<p class="key-note">(Answers will vary. The sample above uses at least three vocabulary words, which are bolded.)</p>`;
                html += `</div>`;
            }
        });
        return html;
    }

    // --- show answers panel ---
    function showAnswers() {
        const panel = document.getElementById('answerKeyDisplay');
        panel.innerHTML = generateAnswerKeyHTML();
        panel.style.display = 'block';
        window.scrollTo({ top: panel.offsetTop - 20, behavior: 'smooth' });
    }

    // initialization
    renderAll();
    document.getElementById('showAnswersBtn').addEventListener('click', showAnswers);
    document.getElementById('clearAllBtn').addEventListener('click', clearAll);
})();