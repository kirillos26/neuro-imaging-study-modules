(function() {

	const readingPassages = {
		r1: {
			title: "Pathologies cérébrales et imagerie médicale",
			paragraphs: [

				"[1] L’imagerie médicale joue un rôle essentiel dans le diagnostic et la prise en charge des pathologies cérébrales. Elle permet de visualiser les structures du cerveau et d’identifier les anomalies responsables des symptômes neurologiques.",

				"[2] Parmi les pathologies les plus fréquentes explorées en imagerie cérébrale figurent les accidents vasculaires cérébraux, les hématomes intracérébraux et les tumeurs du cerveau.",

				"[3] L’accident vasculaire cérébral, appelé AVC, correspond à une interruption ou à une rupture de la circulation sanguine dans une partie du cerveau.",

				"[4] Il existe deux principaux types d’AVC : l’AVC ischémique, dû à l’obstruction d’un vaisseau sanguin, et l’AVC hémorragique, dû à la rupture d’un vaisseau.",

				"[5] L’imagerie joue un rôle majeur dans le diagnostic précoce de l’AVC. Le scanner cérébral est souvent l’examen réalisé en première intention en urgence.",

				"[6] L’IRM cérébrale permet également d’identifier les lésions cérébrales avec une grande précision et peut détecter certaines anomalies plus précocement que le scanner.",

				"[7] Les hématomes intracérébraux correspondent à une accumulation de sang dans le cerveau. Ils peuvent être causés par un traumatisme ou par une rupture vasculaire.",

				"[8] Les tumeurs cérébrales sont des masses anormales se développant dans le cerveau. Parmi elles, on retrouve les méningiomes, les adénomes hypophysaires et les métastases cérébrales.",

				"[9] Certaines anomalies cérébrales peuvent être d’origine congénitale. Ces malformations sont souvent détectées grâce aux techniques d’imagerie médicale.",

				"[10] Grâce aux différentes techniques d’imagerie comme le scanner, l’IRM et l’angiographie, les médecins peuvent poser un diagnostic précis et orienter le traitement des pathologies cérébrales."
			]
		}
	};

	const vocabList = [

		{
			term: "pathologie cérébrale",
			definition: "maladie affectant le cerveau"
		},
		{
			term: "AVC",
			definition: "accident vasculaire cérébral provoqué par un trouble de la circulation sanguine"
		},
		{
			term: "AVC ischémique",
			definition: "AVC causé par l’obstruction d’un vaisseau sanguin"
		},
		{
			term: "AVC hémorragique",
			definition: "AVC causé par la rupture d’un vaisseau sanguin"
		},
		{
			term: "hématome intracérébral",
			definition: "accumulation de sang dans le cerveau"
		},
		{
			term: "tumeur cérébrale",
			definition: "masse anormale se développant dans le cerveau"
		},
		{
			term: "méningiome",
			definition: "tumeur généralement bénigne développée à partir des méninges"
		},
		{
			term: "adénome hypophysaire",
			definition: "tumeur de l’hypophyse"
		},
		{
			term: "métastase cérébrale",
			definition: "tumeur secondaire provenant d’un cancer situé ailleurs dans le corps"
		},
		{
			term: "malformation congénitale",
			definition: "anomalie présente dès la naissance"
		},
		{
			term: "diagnostic",
			definition: "identification d’une maladie"
		},
		{
			term: "imagerie cérébrale",
			definition: "ensemble des techniques permettant d’explorer le cerveau"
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
			question: "1. Que signifie l’abréviation AVC ?",
			options: [
				"Analyse vasculaire cérébrale",
				"Accident vasculaire cérébral",
				"Anomalie veineuse cérébrale",
				"Analyse volumétrique cérébrale"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Quel examen est souvent réalisé en première intention pour un AVC ?",
			options: [
				"Scanner cérébral",
				"Échographie abdominale",
				"Radiographie pulmonaire",
				"IRM cardiaque"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "3. Quelle pathologie correspond à une accumulation de sang dans le cerveau ?",
			options: [
				"Méningiome",
				"Hématome intracérébral",
				"Métastase",
				"Kyste"
			],
			correctIndex: 1
		}, {
			type: "truefalse",
			statements: [
				"1. L’AVC peut être ischémique ou hémorragique.",
				"2. L’imagerie médicale permet de diagnostiquer les pathologies cérébrales.",
				"3. Les métastases cérébrales sont des tumeurs primaires du cerveau.",
				"4. Les malformations congénitales sont présentes dès la naissance."
			],
			answers: [true, true, false, true]
		}, {
			type: "bankFill",

			wordBank: vocabList.map(v => v.term).sort(() => Math.random() - 0.5),

			items: [
				"Une __________ correspond à une maladie du cerveau.",
				"L’__________ correspond à un trouble de la circulation cérébrale.",
				"Un __________ est causé par l’obstruction d’un vaisseau.",
				"Un __________ est causé par la rupture d’un vaisseau.",
				"Un __________ correspond à une accumulation de sang.",
				"Une __________ correspond à une masse anormale dans le cerveau.",
				"Un __________ est une tumeur développée à partir des méninges.",
				"Un __________ est une tumeur de l’hypophyse.",
				"Une __________ est une tumeur secondaire.",
				"Une __________ est une anomalie présente dès la naissance."
			],

			correctWords: [
				"pathologie cérébrale",
				"AVC",
				"AVC ischémique",
				"AVC hémorragique",
				"hématome intracérébral",
				"tumeur cérébrale",
				"méningiome",
				"adénome hypophysaire",
				"métastase cérébrale",
				"malformation congénitale"
			]
		}, {
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce qu’un AVC ?",
				"2. Citez deux types de tumeurs cérébrales.",
				"3. Quel est le rôle de l’imagerie médicale dans les pathologies cérébrales ?"
			],

			sampleAnswers: [
				"Un accident vasculaire cérébral provoqué par un trouble de la circulation sanguine dans le cerveau.",
				"Méningiome, adénome hypophysaire, métastase cérébrale.",
				"Elle permet de visualiser les lésions, poser un diagnostic et orienter le traitement."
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
				html += `<div class="key-item"><strong>1.</strong> Quelles maladies du cerveau peuvent être diagnostiquées grâce à l’imagerie médicale ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Comment l’imagerie peut-elle aider les médecins à choisir un traitement pour une pathologie cérébrale ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées au diagnostic des pathologies cérébrales.)</p>`;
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