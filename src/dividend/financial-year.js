const data = [];
const d = new Date();
let year = d.getFullYear() + 1;
year = Number(year);
let m = d.getMonth() + 1;
for (let i = 40; i > 0; i--) {
  year = year - 1;
  let a = {
    value: m >= 4 ? `${year}-${year + 1}` : year - 1 + "-" + year,
    label: m >= 4 ? `${year}-${year + 1}` : year - 1 + "-" + year,
  };
  data.push(a);
}

export { data as yearsList };
