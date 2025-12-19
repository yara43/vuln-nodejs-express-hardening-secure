'user strcit';
var fs = require('fs')
module.exports = (app,db) => {
    //https://github.com/BRIKEV/express-jsdoc-swagger
    //Get all the beers available for ordering
    /**
     * GET /v1/order
     * @summary Use to list all available beer(Excessive Data Exposure)(PII Exposure/Oversharing)
     * @tags beer
     * @return {array<Beer>} 200 - success response - application/json
     */
    app.get('/v1/order', (req,res) =>{
        db.beer.findAll({include: "users"})
            .then(beer => {
                res.json(beer);
            });
    });
    /**
     * GET /v1/beer-pic/
     * @summary Get a picture of a beer (Path Traversal)
     * @note http://localhost:5000/v1/beer-pic/?picture=../.env
     * @param {string} picture.query.required picture identifier
     * @tags beer
     */
    const path = require('path');
const uploadsDir = path.join(__dirname, '../../../uploads');

app.get('/v1/beer-pic/', (req, res) => {
    const filename = req.query.picture;

    if (!filename) {
        return res.status(400).send('Missing picture parameter');
    }

    // 1) امنعي أي path traversal: خدي بس اسم الملف بدون مسارات
    const safeName = path.basename(filename); // تشيل ../../

    // 2) اسمحي بس بامتدادات معينة
    const allowedExtensions = ['.jpg', '.jpeg', '.png'];
    const ext = path.extname(safeName).toLowerCase();

    if (!allowedExtensions.includes(ext)) {
        return res.status(400).send('Invalid file type');
    }

    // 3) ابنِ path جوه فولدر uploads بس
    const filePath = path.join(uploadsDir, safeName);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            return res.status(404).send('File not found');
        }

        res.type('image/jpeg');
        return res.send(data);
    });
});


        
   
        /**
     * GET /v1/search/{filter}/{query}
     * @summary Search for a specific beer (SQL Injection)
     * @description sqlmap -u 'http://localhost:5000/search/id/2*'
     * @tags beer
     * @param {string} query.path - the query to search for
     * @param {string} filter.path - the column
     * @return {array<Beer>} 200 - success response - application/json
     */
       app.get('/v1/search/:filter/:query', async (req, res) => {
    const filter = req.params.filter;
    const query = req.params.query;

    // 1) allow only specific columns
    const allowedFilters = ['name', 'brand', 'style']; // عدّلي حسب الأعمدة اللي عندك
    if (!allowedFilters.includes(filter)) {
        return res.status(400).json({ error: 'Invalid filter field' });
    }

    try {
        // 2) استخدمي Sequelize بدل ما تعملي SQL string يدوي
        const where = {};
        where[filter] = query;

        const beers = await db.beer.findAll({ where });

        return res.status(200).json(beers);
    } catch (err) {
        return res.status(500).send('error, query failed: ' + err);
    }
});

};