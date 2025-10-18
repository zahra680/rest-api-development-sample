const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/api/test/:number', (req, res) => {
    const urlNumber = req.params.number;
    const headerId = req.headers.id;
    const bodyArray = req.body;

    console.log('دریافت درخواست - عدد:', urlNumber, 'کد:', headerId);

    if (!Array.isArray(bodyArray)) {
        return res.status(400).json({ message: "not found" });
    }

    const foundItem = bodyArray.find(item => {
        return item.BodyId === headerId || item.BodyIdNumber === urlNumber;
    });

    if (foundItem) {
        console.log('آیتم پیدا شد:', foundItem.name);
        res.json(foundItem);
    } else {
        console.log('آیتم پیدا نشد');
        res.status(404).json({ message: "not found" });
    }
});

app.listen(port, () => {
    console.log(`سرور اجرا شد: http://localhost:${port}`);
});
