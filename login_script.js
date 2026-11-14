async function login() {
    const initdata = await fetch('LogIn_Information.csv')
    const CSVList = await initdata.text();
    console.log(CSVList);
    const username = String(document.getElementById('Username').value);
    const password = String(document.getElementById('Password').value);
    try {
        const Individual_Data = CSVList.trim().split(/\r?\n/).slice(1);
        const LogIn_Success = Individual_Data.some(row => {
            const [CSV_username, CSV_password] = row.split(',');
            return CSV_username?.trim() === username && CSV_password === password;
        });
    
    if (LogIn_Success) {
        document.getElementById('LoginAttempt').textContent = 'YAY';
        window.location.href = 'Home.html';


    } else {
        document.getElementById('LoginAttempt').textContent = 'fail';
    }
    } finally {
        console.log('error');
    } 
}