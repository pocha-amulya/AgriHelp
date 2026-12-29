/* GET homepage */
const index = (req, res) => {
res.render('index', { title: 'AgriHelp' });
};
module.exports = {
index
};