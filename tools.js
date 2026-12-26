const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'variant' });

function lines(value) {
  const result = value.split(/\r?\n/);

  if (result.at(-1) === '') {
    result.pop();
  }

  return result;
}

function sortUnique(value, descending) {
  const uniqueValues = [...new Set(lines(value))];
  uniqueValues.sort((left, right) => collator.compare(left, right));

  if (descending) {
    uniqueValues.reverse();
  }

  return uniqueValues.join('\n');
}

function sortDelimited(value, delimiter, descending) {
  const uniqueValues = [...new Set(value.split(delimiter))];
  uniqueValues.sort((left, right) => collator.compare(left, right));

  if (descending) {
    uniqueValues.reverse();
  }

  return uniqueValues.join(delimiter);
}

function isCommentOrBlank(line) {
  const trimmed = line.trim();
  return trimmed.length === 0 || trimmed.startsWith('!') || trimmed.startsWith('#');
}

function processRuleBlocks(value) {
  const result = [];
  let ruleBlock = [];

  function flushRuleBlock() {
    const normalizedRules = [...new Set(ruleBlock.map((line) => line.trim()))];
    normalizedRules.sort((left, right) => collator.compare(left, right));
    result.push(...normalizedRules);
    ruleBlock = [];
  }

  for (const line of lines(value)) {
    if (isCommentOrBlank(line)) {
      flushRuleBlock();
      result.push(line);
    } else {
      ruleBlock.push(line);
    }
  }

  flushRuleBlock();
  return result.join('\n');
}

function normalizeRules(value) {
  return processRuleBlocks(value);
}

const transforms = {
  joinWithComma: (value) => lines(value).join(','),
  joinWithVerticalBar: (value) => lines(value).join('|'),
  splitByComma: (value) => value.split(',').join('\n'),
  splitByVerticalBar: (value) => value.split('|').join('\n'),
  sortUniqueAscending: (value) => sortUnique(value, false),
  sortUniqueDescending: (value) => sortUnique(value, true),
  sortCommaAscending: (value) => sortDelimited(value, ',', false),
  sortCommaDescending: (value) => sortDelimited(value, ',', true),
  sortVerticalBarAscending: (value) => sortDelimited(value, '|', false),
  sortVerticalBarDescending: (value) => sortDelimited(value, '|', true),
  normalizeRules,
};

module.exports = { transforms };
