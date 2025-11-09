function displayUsers(users){
    const container = document.getElementById('users-container');

    users.forEach(user => {
        // gunakan manipulasi DOM untuk paparkan data
        const userDiv = document.createElement('div');
        userDiv.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Username:</strong>${user.username}</p>
        <p><strong>Email:</strong>${user.email}</p>
        <hr>
    `;
    container.appendChild(userDiv);
    });
}

async function fetchUsers(){
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        displayUsers(data); // Fungsi papar data
        console.log(data); // Semak data di konsol dahulu
    } catch (error) {
        // Lengkapkan kod untuk paparkan mesej ralat
        const container = document.getElementById('users-container');
        container.innerHTML = "Gagal mengambil data";
        
        console.error('Gagal mengambil data:', error);

    }
}
fetchUsers();