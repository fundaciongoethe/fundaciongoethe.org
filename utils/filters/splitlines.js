function splitlines(input, maxCharLength, maxLines) {
  if (!input) return [];
  const parts = String(input).split(' ');
  const lines = parts.reduce(function (acc, cur) {
    if (!acc.length) {
      return [cur];
    }

    const lastOne = acc[acc.length - 1];
    if (lastOne.length + cur.length + 1 > maxCharLength) {
      return [...acc, cur];
    }

    acc[acc.length - 1] = lastOne + ' ' + cur;
    return acc;
  }, []);

  if (!maxLines || lines.length <= maxLines) return lines;

  const head = lines.slice(0, maxLines - 1);
  const tail = lines.slice(maxLines - 1).join(' ');
  return [...head, tail];
}

module.exports = { splitlines };
