(function() {

	const exercises = [

		{
			type: "mcq",
			question: "1. Quelle technique est considérée comme l’examen de référence pour l’exploration du système nerveux central ?",
			options: [
				"La radiographie du crâne",
				"La tomodensitométrie",
				"L’IRM",
				"L’échographie"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "2. Quel est l’examen de première intention devant un traumatisme crânien grave ?",
			options: [
				"IRM cérébrale",
				"Scanner cérébral sans injection",
				"Radiographie du crâne",
				"Échographie Doppler"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "3. Dans un AVC ischémique aigu, quelle technique permet la détection la plus précoce ?",
			options: [
				"Radiographie",
				"Scanner",
				"IRM diffusion",
				"Angiographie"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "4. Quelle séquence IRM supprime le signal du liquide céphalo-rachidien ?",
			options: [
				"T1",
				"T2",
				"FLAIR",
				"Diffusion"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "5. Quel type d’AVC est dû à une rupture vasculaire ?",
			options: [
				"AVC ischémique",
				"AVC embolique",
				"AVC hémorragique",
				"AVC lacunaire"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "6. Quel artefact échographique est associé aux structures calcifiées ?",
			options: [
				"Renforcement postérieur",
				"Cône d’ombre acoustique",
				"Artefact miroir",
				"Artefact Doppler"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "7. Quelle structure est étudiée par le Doppler transcrânien ?",
			options: [
				"Les ventricules cérébraux",
				"Les artères cérébrales",
				"Les méninges",
				"Les sinus"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "8. Quelle pathologie est caractérisée par une dilatation d’une artère ?",
			options: [
				"Thrombose",
				"Anévrisme",
				"Hématome",
				"Sténose"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "9. Quel examen permet la meilleure étude des structures osseuses du crâne ?",
			options: [
				"IRM",
				"Scanner",
				"Échographie",
				"Doppler"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "10. Quel phénomène est étudié en IRM de diffusion ?",
			options: [
				"La circulation sanguine",
				"La densité osseuse",
				"Le mouvement des molécules d’eau",
				"La pression intracrânienne"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "11. Que signifie DSA en angiographie ?",
			options: [
				"Digital Subtraction Angiography",
				"Direct Scan Analysis",
				"Dynamic Signal Acquisition",
				"Digital Spectrum Analysis"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "12. Quelle technique d’imagerie utilise des ultrasons ?",
			options: [
				"Scanner",
				"IRM",
				"Radiographie",
				"Échographie"
			],
			correctIndex: 3
		},

		{
			type: "mcq",
			question: "13. Quelle pathologie correspond à une accumulation de sang dans le cerveau ?",
			options: [
				"Méningiome",
				"Hématome intracérébral",
				"Métastase",
				"Kyste"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "14. Quelle technique permet d’étudier la circulation sanguine cérébrale ?",
			options: [
				"Doppler",
				"Radiographie",
				"Scanner thoracique",
				"IRM cardiaque"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "15. Quel paramètre mesure le coefficient ADC ?",
			options: [
				"La densité osseuse",
				"La mobilité des molécules d’eau",
				"La vitesse du flux sanguin",
				"La pression intracrânienne"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "16. Quelle structure protège le cerveau ?",
			options: [
				"Les méninges",
				"Les sinus",
				"Les ventricules",
				"Les neurones"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "17. Quelle technique utilise un champ magnétique puissant ?",
			options: [
				"Scanner",
				"Radiographie",
				"IRM",
				"Échographie"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "18. Quelle technique permet de reconstruire des images 3D des structures osseuses ?",
			options: [
				"Scanner",
				"Radiographie",
				"Échographie",
				"Doppler"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "19. Quelle tumeur provient des méninges ?",
			options: [
				"Méningiome",
				"Métastase",
				"Gliome",
				"Adénome hypophysaire"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "20. Quelle est la vitesse moyenne des ultrasons dans les tissus mous ?",
			options: [
				"540 m/s",
				"1540 m/s",
				"3000 m/s",
				"500 m/s"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "21. Quel examen utilise un produit de contraste iodé ?",
			options: [
				"Scanner",
				"IRM",
				"Échographie",
				"Doppler"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "22. Quelle pathologie correspond à une obstruction d’un vaisseau cérébral ?",
			options: [
				"AVC ischémique",
				"AVC hémorragique",
				"Hématome",
				"Méningiome"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "23. Quel mode échographique produit une image bidimensionnelle ?",
			options: [
				"Mode A",
				"Mode B",
				"Mode TM",
				"Mode C"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "24. Quelle technique permet de visualiser les vaisseaux cérébraux ?",
			options: [
				"Angiographie",
				"Radiographie",
				"Scanner abdominal",
				"Échographie thyroïdienne"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "25. Quel examen ne produit pas de rayonnements ionisants ?",
			options: [
				"Scanner",
				"Radiographie",
				"IRM",
				"Angiographie"
			],
			correctIndex: 2
		},
		
		{
			type: "mcq",
			question: "26. Quel est l’objectif principal de la tomodensitométrie dans le traumatisme crânien ?",
			options: [
				"Étudier la fonction neuronale",
				"Détecter rapidement une hémorragie intracrânienne",
				"Analyser l’activité électrique cérébrale",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "27. Quel examen permet la meilleure visualisation des tissus mous cérébraux ?",
			options: [
				"Radiographie",
				"Scanner",
				"IRM",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "28. Quelle technique permet d’étudier les vaisseaux cérébraux de manière invasive ?",
			options: [
				"Angiographie conventionnelle",
				"Angio-IRM",
				"Angio-scanner",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "29. Dans l’IRM, la séquence T2 met principalement en évidence :",
			options: [
				"Les structures osseuses",
				"Les anomalies tissulaires et les œdèmes",
				"La circulation sanguine",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "30. Quel élément est indispensable pour produire des ultrasons dans une sonde échographique ?",
			options: [
				"Cristal piézoélectrique",
				"Antenne radio",
				"Tube à rayons X",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "31. Quelle technique permet de mesurer la vitesse du flux sanguin ?",
			options: [
				"Doppler",
				"Radiographie",
				"Scanner standard",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "32. Quelle pathologie correspond à une connexion anormale entre une artère et une veine ?",
			options: [
				"Méningiome",
				"Malformation artério-veineuse",
				"Adénome hypophysaire",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "33. Le coefficient ADC est utilisé pour :",
			options: [
				"Mesurer la perfusion cérébrale",
				"Évaluer la diffusion des molécules d’eau",
				"Calculer la pression intracrânienne",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "34. Quel examen est le plus rapide en situation d’urgence neurologique ?",
			options: [
				"IRM",
				"Scanner",
				"Angiographie",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "35. Quelle structure est remplie de liquide céphalo-rachidien ?",
			options: [
				"Les ventricules cérébraux",
				"Les sinus",
				"Les méninges",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "36. Quel artefact échographique est typiquement observé derrière une structure calcifiée ?",
			options: [
				"Renforcement postérieur",
				"Cône d’ombre acoustique",
				"Artefact miroir",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "37. L’angio-IRM permet :",
			options: [
				"L’étude des vaisseaux cérébraux",
				"La visualisation du flux sanguin",
				"Une exploration non invasive des artères",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 3
		},

		{
			type: "mcq",
			question: "38. Quelle technique d’imagerie est la plus sensible pour détecter un AVC aigu ?",
			options: [
				"Radiographie",
				"Scanner sans injection",
				"IRM diffusion",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "39. Quel est le rôle principal du produit de contraste en angiographie ?",
			options: [
				"Augmenter la densité osseuse",
				"Rendre visibles les vaisseaux sanguins",
				"Réduire le bruit de l’image",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "40. Quelle pathologie correspond à une tumeur bénigne développée à partir des méninges ?",
			options: [
				"Méningiome",
				"Gliome",
				"Métastase",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "41. Quelle technique permet d’étudier les fibres nerveuses cérébrales ?",
			options: [
				"Tractographie (DTI)",
				"Radiographie",
				"Scanner standard",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "42. Quel est l’avantage principal de l’échographie ?",
			options: [
				"Absence de rayonnements ionisants",
				"Examen rapide",
				"Possibilité de répéter l’examen",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 3
		},

		{
			type: "mcq",
			question: "43. Quel examen est contre-indiqué chez certains patients porteurs de dispositifs métalliques ?",
			options: [
				"IRM",
				"Radiographie",
				"Scanner",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "44. Quelle technique permet une reconstruction tridimensionnelle précise des structures osseuses ?",
			options: [
				"Scanner",
				"Radiographie simple",
				"Échographie",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "45. L’œdème cytotoxique est observé principalement dans :",
			options: [
				"L’AVC ischémique",
				"Les fractures",
				"Les infections pulmonaires",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "46. Quelle technique d’imagerie peut être utilisée à la fois pour le diagnostic et le traitement ?",
			options: [
				"Radiologie interventionnelle",
				"Radiographie",
				"Scanner simple",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "47. Quelle structure anatomique fait partie du système nerveux central ?",
			options: [
				"Encéphale",
				"Moelle épinière",
				"Méninges",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 3
		},

		{
			type: "mcq",
			question: "48. Quelle technique permet l’étude des mouvements microscopiques de l’eau dans les tissus ?",
			options: [
				"IRM de diffusion",
				"Radiographie",
				"Échographie",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 0
		},

		{
			type: "mcq",
			question: "49. Quel examen utilise un champ magnétique puissant pour produire des images ?",
			options: [
				"Scanner",
				"IRM",
				"Radiographie",
				"Aucune proposition n’est vraie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "50. L’imagerie médicale permet :",
			options: [
				"Le diagnostic des pathologies cérébrales",
				"La planification des traitements",
				"La surveillance de l’évolution des maladies",
				"Toutes les autres propositions sont vraies"
			],
			correctIndex: 3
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

    container.innerHTML = '';

    // randomize exercise order
    const shuffledExercises = exercises;

    shuffledExercises.forEach((ex, idx) => {

        const card = document.createElement('div');
        card.className = 'exercise-card';

        // -------------------------
        // MULTIPLE CHOICE
        // -------------------------
	if (ex.type === 'mcq') {

		card.innerHTML = `

			<p><strong>${ex.question}</strong></p>

			<div class="choices-row"></div>

			<div class="mcq-buttons">
				<button class="submit-btn">Soumettre</button>
				<button class="reset-btn">Refaire</button>
			</div>

			<div class="mcq-result"></div>
		`;

		const row = card.querySelector('.choices-row');
		const resultDiv = card.querySelector('.mcq-result');

		ex.options.forEach((opt, optIdx) => {

			let letter = String.fromCharCode(65 + optIdx);

			let label = document.createElement('label');
			label.className = 'radio-option';

			label.innerHTML = `
				<input type="radio" name="mcq_${idx}" value="${optIdx}">
				${letter}. ${opt}
			`;

			row.appendChild(label);
		});

		// bouton soumettre
		card.querySelector('.submit-btn').addEventListener('click', () => {

			const selected = card.querySelector(`input[name="mcq_${idx}"]:checked`);

			if (!selected) {
				resultDiv.innerHTML = "⚠️ Choisissez une réponse.";
				resultDiv.style.color = "orange";
				return;
			}

			const value = parseInt(selected.value);

			if (value === ex.correctIndex) {

				resultDiv.innerHTML = "✅ Correct";
				resultDiv.style.color = "green";

			} else {

				resultDiv.innerHTML = "❌ Incorrect";
				resultDiv.style.color = "red";

			}

		});

		// bouton refaire
		card.querySelector('.reset-btn').addEventListener('click', () => {

			card.querySelectorAll(`input[name="mcq_${idx}"]`)
				.forEach(r => r.checked = false);

			resultDiv.innerHTML = "";

		});
	}

			container.appendChild(card);
		});
	}

// ------------------------------------------------------------
// CLEAR ALL INPUTS
// ------------------------------------------------------------

function clearAll() {

    document.querySelectorAll('input, textarea').forEach(el => {

        if (el.type !== 'button' && el.type !== 'submit') {

            if (el.type === 'radio' || el.type === 'checkbox') {
                el.checked = false;
            } else {
                el.value = '';
            }

        }

    });

}

// ------------------------------------------------------------
// GENERATE ANSWER KEY
// ------------------------------------------------------------

function generateAnswerKeyHTML() {

    let html = `<h3>📋 ANSWER KEY</h3>`;

    exercises.forEach((ex, idx) => {

        if (ex.type === 'preview') {

            html += `<div class="key-section"><h4>🔹 A. Preview questions</h4>`;
            html += `<p class="key-note">(Open-ended – answers may vary)</p>`;
            html += `</div>`;

        } else if (ex.type === 'vocabMatch') {

            html += `<div class="key-section"><h4>🔸 Vocabulary match</h4><table>`;

            ex.items.forEach((item, i) => {

                html += `<tr>
                            <td>${i + 1}. ${item.term}</td>
                            <td><strong>${item.correct}</strong> (${item.definition})</td>
                         </tr>`;

            });

            html += `</table></div>`;
        } else if (ex.type === 'mcq') {

            html += `
                <div class="key-item">
                    <strong>${ex.question}</strong> → 
                    ${String.fromCharCode(65 + ex.correctIndex)}. 
                    ${ex.options[ex.correctIndex]}
                </div>
            `;

            html += `</div>`;
        } else if (ex.type === 'truefalse') {

            html += `<div class="key-section"><h4>🔸 True / False</h4><table>`;

            ex.statements.forEach((stmt, i) => {

                let answer = ex.answers[i] ? 'T' : 'F';

                html += `<tr>
                            <td>${stmt}</td>
                            <td><strong>${answer}</strong></td>
                         </tr>`;

            });

            html += `</table></div>`;
        } else if (ex.type === 'mainIdeaMatch') {

            html += `<div class="key-section"><h4>🔹 Main idea match</h4>`;

            ex.headings.forEach((head, hidx) => {

                let paraNum = ex.correctParagraphNumbers[hidx];

                html += `<div class="key-item">
                            <strong>${head}</strong> → Paragraph ${paraNum}
                         </div>`;
            });

            html += `</div>`;
        } else if (ex.type === 'shortAnswer') {

            html += `<div class="key-section"><h4>🔸 Short answer (sample)</h4>`;

            ex.questions.forEach((q, qIdx) => {

                html += `<div class="key-item">
                            <strong>Q${qIdx + 1}:</strong> ${ex.sampleAnswers[qIdx]}
                         </div>`;
            });

            html += `<p class="key-note">(Answers may vary.)</p>`;
            html += `</div>`;
        } else if (ex.type === 'bankFill') {

            html += `<div class="key-section"><h4>🔹 Vocabulary in context</h4>`;

            ex.items.forEach((sent, i) => {

                html += `<div class="key-item">
                            ${sent} → <strong>${ex.correctWords[i]}</strong>
                         </div>`;
            });

            html += `</div>`;
        } else if (ex.type === 'paragraphResponse') {

            html += `<div class="key-section"><h4>🔹 Written response (sample)</h4>`;

            html += `<div class="key-item" style="display:block;border-bottom:none;">
                        ${ex.sampleAnswer}
                     </div>`;

            html += `<p class="key-note">(Answers will vary.)</p>`;
            html += `</div>`;
        }

    });

    return html;
}

// ------------------------------------------------------------
// SHOW ANSWERS
// ------------------------------------------------------------

function showAnswers() {

    const panel = document.getElementById('answerKeyDisplay');

    panel.innerHTML = generateAnswerKeyHTML();
    panel.style.display = 'block';

    window.scrollTo({
        top: panel.offsetTop - 20,
        behavior: 'smooth'
    });
}

// ------------------------------------------------------------
// INITIALIZATION
// ------------------------------------------------------------

renderAll();

document
    .getElementById('showAnswersBtn')
    .addEventListener('click', showAnswers);

document
    .getElementById('clearAllBtn')
    .addEventListener('click', clearAll);
})();