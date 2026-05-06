const parseText = (text) => {
  const regex = /\[true:\s*([^,]+),\s*false:\s*([^\]]+)\]/g;
  const parts = [];
  let lastIndex = 0;
  let match;
  let questionId = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({
        type: 'text',
        content: text.substring(lastIndex, match.index)
      });
    }

    parts.push({
      type: 'question',
      id: questionId++,
      correctAnswer: match[1].trim(),
      wrongAnswer: match[2].trim(),
      userAnswer: null,
      isCorrect: null
    });

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({
      type: 'text',
      content: text.substring(lastIndex)
    });
  }

  return parts;
};

export default parseText;
