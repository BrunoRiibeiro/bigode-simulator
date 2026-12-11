window.QuestionContentView = (function () {
	function formatExplanation(text) {
		const escapedText = AppUtils.escapeHtml(String(text));
		const linkedText = escapedText.replace(/https?:\/\/[^\s<]+/g,
			function (url) {
				return ('<a href="' + url + '" target="_blank" ' +
					'rel="noopener noreferrer">' + url + '</a>');
			}
		);

		return linkedText.replace(/\n/g, "<br>");
	}

	function buildExplanation(item) {
		if (!item.explanation) { return ""; }
		return (
			'<div class="result-item__explanation">' +
			'<div class="result-item__explanation-header">' +
			'<strong>Explanation:</strong>' +
			buildExplanationBadges(item) +
			'</div>' +
			'<div class="result-item__explanation-content">' +
			formatExplanation(item.explanation) +
			'</div>' +
			'</div>'
		);
	}

	function buildExplanationBadges(item) {
		const tags = Array.isArray(item.tags) ? item.tags : [];
		const badges = [];

		if (tags.includes("ai-generated"))
			badges.push(
				'<span class="result-item__badge result-item__badge--ai">' +
				'<span aria-hidden="true">✦</span> AI Generated' +
				'</span>'
			);
		if (tags.includes("doc-verified"))
			badges.push(
				'<span class="result-item__badge result-item__badge--verified">' +
				'<span aria-hidden="true">✓</span> Doc Verified' +
				'</span>'
			);

		return badges.join("");
	}

	function formatTextAnswers(answer) {
		const answers = Array.isArray(answer) ? answer : [];
		if (!answers.length) { return "—"; }
		return answers
			.map(function (item) {
				return AppUtils.escapeHtml(String(item));
			})
			.join(" | ");
	}

	function buildTextAnswerResult(selected, correct, isCorrect, isAnswered) {
		const selectedClass = !isAnswered
			? "text-answer__value--blank"
			: isCorrect
			? "text-answer__value--correct"
			: "text-answer__value--wrong";

		return (
			'<div class="text-answer__result">' +
			'<div class="text-answer__result-group">' +
			'<strong>Selected:</strong>' +
			'<div class="text-answer__value ' + selectedClass + '">' +
			formatTextAnswers(selected) +
			'</div>' +
			'</div>' +
			'<div class="text-answer__result-group">' +
			'<strong>Correct:</strong>' +
			'<div class="text-answer__value text-answer__value--correct">' +
			formatTextAnswers(correct) +
			'</div>' +
			'</div>' +
			'</div>'
		);
	}

	return {
		buildExplanation,
		formatTextAnswers,
		buildTextAnswerResult
	};
})();
