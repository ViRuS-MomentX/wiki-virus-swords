const plain = (s) => s.toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9+]+/g, " ").trim();
const stem = (w) => w.length > 7 ? w.slice(0, -3) : w.length > 5 ? w.slice(0, -2) : w.length > 3 ? w.slice(0, -1) : w;
function slips(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let two = [], one = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(one[j] + 1, row[j - 1] + 1, one[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    two = one;
    one = row;
  }
  return one[b.length];
}
function meets(w, t) {
  if (w === t) return 1;
  if (w.length > 1 && t.startsWith(w)) return 0.9;
  const s = stem(w);
  if (s.length > 2 && t.startsWith(s) && Math.abs(t.length - w.length) < 5) return 0.8;
  if (w.length > 3) {
    const max = w.length > 7 ? 2 : 1;
    if (slips(w, t.slice(0, Math.max(w.length, t.length > w.length + 2 ? w.length : t.length)), max) <= max) return 0.5;
  }
  return 0;
}
const find = (ask, text) => {
  const words = plain(text).split(" ");
  return plain(ask).split(" ").every((w) => words.some((t) => meets(w, t)));
};
export {
  find as f,
  meets as m,
  plain as p
};
