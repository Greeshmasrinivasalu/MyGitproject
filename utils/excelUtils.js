const XLSX = require('xlsx');
const fs = require('fs'); // Built-in Node.js file system module

function dataFromExcel(filePath, sheetName) {
    // Check if the file actually exists before trying to read it
    if (!fs.existsSync(filePath)) {
        throw new Error(`EXCEL ERROR: Cannot find file at ${filePath}. Check your spelling and folder!`);
    }

    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[sheetName];
    
    if (!sheet) {
        throw new Error(`EXCEL ERROR: Cannot find sheet named "${sheetName}" in ${filePath}`);
    }

    return XLSX.utils.sheet_to_json(sheet);
}

module.exports = { dataFromExcel };