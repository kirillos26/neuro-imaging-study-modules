(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1: {
			title: "Angiographie cérébrale et radiologie interventionnelle",
			paragraphs: [

				"[1] L’angiographie est une technique d’imagerie médicale utilisée pour visualiser les vaisseaux sanguins. Elle permet d’étudier les artères et les veines du cerveau avec une grande précision.",

				"[2] L’angiographie cérébrale conventionnelle est également appelée DSA (Digital Subtraction Angiography). Elle consiste à injecter un produit de contraste dans les vaisseaux sanguins afin de les rendre visibles sur les images radiologiques.",

				"[3] Pour réaliser cet examen, un cathéter est généralement introduit dans une artère périphérique, souvent l’artère fémorale au niveau de l’aine.",

				"[4] Le cathéter est ensuite guidé sous contrôle radiologique jusqu’aux artères cérébrales. Le produit de contraste est injecté et des images des vaisseaux sont obtenues.",

				"[5] L’angiographie permet de diagnostiquer plusieurs pathologies vasculaires cérébrales comme les anévrismes, les malformations artério-veineuses et certaines thromboses.",

				"[6] Aujourd’hui, des techniques non invasives sont également utilisées pour étudier les vaisseaux cérébraux, notamment l’angio-scanner et l’angio-IRM.",

				"[7] L’angio-scanner utilise la tomodensitométrie associée à l’injection d’un produit de contraste pour visualiser les artères cérébrales.",

				"[8] L’angio-IRM permet également d’étudier les vaisseaux sans utiliser de rayons X et parfois sans injection de produit de contraste.",

				"[9] L’angiographie joue aussi un rôle important en radiologie interventionnelle. Elle permet de traiter certaines pathologies vasculaires par voie endovasculaire.",

				"[10] Grâce à ces techniques, il est possible de traiter des malformations vasculaires ou d’occlure certains vaisseaux pathologiques sans recourir à une chirurgie ouverte."
			]
		}
	};

	const vocabList = [

		{
			term: "angiographie",
			definition: "technique d’imagerie permettant de visualiser les vaisseaux sanguins"
		},
		{
			term: "DSA",
			definition: "angiographie par soustraction numérique"
		},
		{
			term: "produit de contraste",
			definition: "substance injectée pour améliorer la visibilité des structures"
		},
		{
			term: "cathéter",
			definition: "tube flexible introduit dans un vaisseau sanguin"
		},
		{
			term: "artère fémorale",
			definition: "grande artère située dans la cuisse"
		},
		{
			term: "vaisseau sanguin",
			definition: "structure transportant le sang dans l’organisme"
		},
		{
			term: "anévrisme",
			definition: "dilatation anormale d’une artère"
		},
		{
			term: "malformation artério-veineuse",
			definition: "connexion anormale entre une artère et une veine"
		},
		{
			term: "angio-scanner",
			definition: "scanner utilisé pour visualiser les vaisseaux sanguins"
		},
		{
			term: "angio-IRM",
			definition: "IRM utilisée pour étudier les vaisseaux sanguins"
		},
		{
			term: "radiologie interventionnelle",
			definition: "discipline utilisant l’imagerie pour traiter certaines maladies"
		},
		{
			term: "traitement endovasculaire",
			definition: "traitement réalisé à l’intérieur des vaisseaux sanguins"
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
		}, {
			type: "mcq",
			question: "1. Quelle technique permet de visualiser les vaisseaux sanguins ?",
			options: [
				"Radiographie",
				"Angiographie",
				"Échographie abdominale",
				"Endoscopie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Dans quelle artère le cathéter est-il généralement introduit pour une angiographie cérébrale ?",
			options: [
				"Artère radiale",
				"Artère carotide",
				"Artère fémorale",
				"Artère pulmonaire"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "3. Quelle technique permet d’étudier les vaisseaux cérébraux sans rayons X ?",
			options: [
				"Angio-IRM",
				"Radiographie",
				"Scanner thoracique",
				"Radiographie pulmonaire"
			],
			correctIndex: 0
		}, {
			type: "truefalse",
			statements: [
				"1. L’angiographie permet de visualiser les vaisseaux sanguins.",
				"2. La DSA signifie Digital Subtraction Angiography.",
				"3. L’angiographie ne peut être utilisée que pour le diagnostic.",
				"4. L’angio-scanner utilise la tomodensitométrie."
			],
			answers: [true, true, false, true]
		}, {
			type: "bankFill",

			wordBank: vocabList.map(v => v.term).sort(() => Math.random() - 0.5),

			items: [
				"L’__________ permet de visualiser les vaisseaux sanguins.",
				"La __________ signifie Digital Subtraction Angiography.",
				"Le __________ est injecté pour améliorer la visibilité.",
				"Un __________ est un tube introduit dans un vaisseau.",
				"L’__________ est souvent utilisée pour introduire le cathéter.",
				"Un __________ transporte le sang dans l’organisme.",
				"Un __________ correspond à une dilatation d’une artère.",
				"Une __________ est une connexion anormale entre artère et veine.",
				"L’__________ permet d’étudier les vaisseaux par scanner.",
				"L’__________ correspond au traitement réalisé à l’intérieur des vaisseaux."
			],

			correctWords: [
				"angiographie",
				"DSA",
				"produit de contraste",
				"cathéter",
				"artère fémorale",
				"vaisseau sanguin",
				"anévrisme",
				"malformation artério-veineuse",
				"angio-scanner",
				"traitement endovasculaire"
			]
		}, {
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce que l’angiographie ?",
				"2. Quel est le rôle du produit de contraste ?",
				"3. Citez deux pathologies étudiées par l’angiographie cérébrale."
			],

			sampleAnswers: [
				"Technique d’imagerie permettant de visualiser les vaisseaux sanguins.",
				"Il permet de rendre les vaisseaux visibles sur les images radiologiques.",
				"Anévrismes, malformations artério-veineuses, thromboses."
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
				html += `<div class="key-item"><strong>1.</strong> Comment les médecins peuvent-ils visualiser les vaisseaux sanguins du cerveau ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Quelles anomalies vasculaires peuvent être détectées grâce à l’angiographie ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées à l’imagerie vasculaire.)</p>`;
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