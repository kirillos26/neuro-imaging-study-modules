(function() {

	const readingPassages = {
		r1: {
			title: "Imagerie par Résonance Magnétique (IRM)",
			paragraphs: [

				"[1] L’imagerie par résonance magnétique, appelée IRM, est une technique d’imagerie médicale utilisant un champ magnétique puissant et des ondes radio pour produire des images détaillées du corps humain.",

				"[2] L’IRM est considérée comme l’examen de référence pour l’exploration du système nerveux central. Elle permet d’obtenir des images très précises du cerveau, de la moelle épinière et des structures environnantes.",

				"[3] Contrairement au scanner, l’IRM n’utilise pas de rayons X. Elle repose sur les propriétés magnétiques des atomes d’hydrogène présents dans les tissus du corps.",

				"[4] L’IRM permet une excellente visualisation des tissus mous. Elle est donc particulièrement utile pour diagnostiquer de nombreuses pathologies neurologiques.",

				"[5] Plusieurs séquences IRM sont utilisées pour analyser les tissus cérébraux. Les plus courantes sont les séquences T1, T2 et FLAIR.",

				"[6] La séquence T1 est utile pour l’étude de l’anatomie cérébrale et pour l’analyse des structures normales du cerveau.",

				"[7] La séquence T2 met en évidence les anomalies des tissus, notamment les lésions inflammatoires, les œdèmes ou certaines tumeurs.",

				"[8] La séquence FLAIR permet de mieux visualiser certaines lésions en supprimant le signal du liquide céphalo-rachidien.",

				"[9] L’IRM peut également utiliser des techniques avancées comme l’imagerie de diffusion, la perfusion ou la spectroscopie pour analyser les fonctions cérébrales.",

				"[10] Grâce à ces nombreuses séquences et techniques, l’IRM permet une analyse très complète du cerveau et joue un rôle essentiel dans le diagnostic et la surveillance des maladies neurologiques."
			]
		}
	};

	const vocabList = [

		{
			term: "IRM",
			definition: "imagerie par résonance magnétique utilisant un champ magnétique et des ondes radio"
		},
		{
			term: "champ magnétique",
			definition: "champ physique utilisé par l’IRM pour produire des images"
		},
		{
			term: "onde radio",
			definition: "signal électromagnétique utilisé pour générer les images IRM"
		},
		{
			term: "tissu mou",
			definition: "tissu non osseux comme le cerveau ou les muscles"
		},
		{
			term: "séquence IRM",
			definition: "type de réglage utilisé pour obtenir différentes images"
		},
		{
			term: "séquence T1",
			definition: "séquence IRM utilisée pour étudier l’anatomie cérébrale"
		},
		{
			term: "séquence T2",
			definition: "séquence IRM permettant de visualiser certaines lésions"
		},
		{
			term: "FLAIR",
			definition: "séquence IRM supprimant le signal du liquide céphalo-rachidien"
		},
		{
			term: "liquide céphalo-rachidien",
			definition: "liquide entourant le cerveau et la moelle épinière"
		},
		{
			term: "œdème",
			definition: "accumulation de liquide dans les tissus"
		},
		{
			term: "perfusion",
			definition: "technique IRM permettant d’étudier la circulation sanguine"
		},
		{
			term: "spectroscopie",
			definition: "technique IRM analysant la composition chimique des tissus"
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
			question: "1. Quelle technologie est utilisée par l’IRM ?",
			options: [
				"Rayons X",
				"Ultrasons",
				"Champ magnétique et ondes radio",
				"Rayonnement gamma"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "2. Quelle séquence IRM est utilisée principalement pour étudier l’anatomie cérébrale ?",
			options: [
				"T1",
				"T2",
				"FLAIR",
				"Doppler"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "3. Quelle séquence IRM permet de supprimer le signal du liquide céphalo-rachidien ?",
			options: [
				"T1",
				"T2",
				"FLAIR",
				"Scanner"
			],
			correctIndex: 2
		},

		{
			type: "truefalse",
			statements: [
				"1. L’IRM utilise des rayons X.",
				"2. L’IRM est l’examen de référence pour l’étude du cerveau.",
				"3. La séquence T2 permet de visualiser certaines lésions.",
				"4. L’IRM peut analyser la circulation sanguine grâce à la perfusion."
			],
			answers: [false, true, true, true]
		},

		
		{
			type: "bankFill",

			wordBank: [...vocabList.map(v => v.term)].sort(() => Math.random() - 0.5),

			items: [
				"L’__________ utilise un champ magnétique puissant.",
				"Le __________ est utilisé pour produire les images.",
				"Une __________ correspond à un type d’image IRM.",
				"La __________ permet l’étude de l’anatomie cérébrale.",
				"La __________ met en évidence certaines lésions.",
				"La __________ supprime le signal du liquide céphalo-rachidien.",
				"Le __________ entoure le cerveau et la moelle épinière.",
				"Un __________ correspond à une accumulation de liquide dans les tissus.",
				"La __________ permet d’étudier la circulation sanguine.",
				"La __________ permet d’analyser la composition chimique des tissus."
			],

			correctWords: [
				"IRM",
				"champ magnétique",
				"séquence IRM",
				"séquence T1",
				"séquence T2",
				"FLAIR",
				"liquide céphalo-rachidien",
				"œdème",
				"perfusion",
				"spectroscopie"
			]
		},

		{
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce que l’IRM ?",
				"2. Citez deux séquences utilisées en IRM.",
				"3. Pourquoi l’IRM est-elle très utile en neurologie ?"
			],

			sampleAnswers: [
				"Technique d’imagerie médicale utilisant un champ magnétique et des ondes radio.",
				"T1, T2, FLAIR.",
				"Parce qu’elle permet une excellente visualisation des tissus mous et des lésions cérébrales."
			]
		}

	];

    // ------------------------------------------------------------
    //  R E N D E R   (data driven)
    // ------------------------------------------------------------
    const container = document.getElementById('dynamicExercises');
    const answerDiv = document.getElementById('answerKeyDisplay');

    // Use the enhanced answer key styles
    answerDiv.classList.remove('answer-panel');
    answerDiv.classList.add('answer-key-panel');

    function renderAll() {
        container.innerHTML = ''; // start fresh

        // Add the only reading passage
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
                
                // Build definition map from items
                const defMap = {};
                ex.items.forEach(item => { defMap[item.correct] = item.definition; });
                
                // Display definitions in alphabetical order by letter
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

                // Table for terms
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
            // BANK FILL (vocabulary in context)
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
				html += `<div class="key-item"><strong>1.</strong> En quoi l’IRM est-elle différente du scanner pour produire des images du cerveau ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Pourquoi l’IRM est-elle particulièrement utile pour l’étude des tissus mous ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées à l’IRM.)</p>`;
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