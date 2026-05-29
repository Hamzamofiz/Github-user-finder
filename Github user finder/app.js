async function searchUser() {
    const userInput = document.getElementById("username").value;
    const profileDiv = document.getElementById("profile");

    if (!userInput) {
        alert("Pehle naam toh likho jani!");
        return;
    }

    try {
        
        const response = await fetch(`https://api.github.com/users/${userInput}`);
        
        if (!response.ok) {
            throw new Error("User nahi mila!"); 
        }

        const data = await response.json();
        profileDiv.innerHTML = `
            <div style="border: 1px solid #ccc; padding: 20px; margin-top: 20px;">
                <img src="${data.avatar_url}" width="100" style="border-radius: 50%">
                <h2>${data.name || "Naam nahi hai"}</h2>
                <p>${data.bio || "Is bande ne bio nahi likhi."}</p>
                <ul>
                    <li>Followers: ${data.followers}</li>
                    <li>Following: ${data.following}</li>
                    <li>Repos: ${data.public_repos}</li>
                </ul>
                <a href="${data.html_url}" target="_blank">Profile Dekho</a>
            </div>
        `;

    } catch (error) {
        profileDiv.innerHTML = `<p style="color: red;">${error.message}</p>`;
    }
}