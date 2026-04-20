let users = [
    {
        name: "Elish",
        pic: "images/card.avif",
        bio: "capturing moments 📸 | storytelling"
    },
    {
        name: "Alia Bhatt",
        pic: "images/alia bhatt.jpg",
        bio: "dream big  | living the moment 🌸"
    },
    {
        name: "Diva John",
        pic: "images/divea john.jpg",
        bio: "confidence is my power 💃"
    },
    {
        name: "Kiara Mehta",
        pic: "images/kiara mehta.jpg",
        bio: "smile more 😊 | stress less"
    },
    {
        name: "Makena",
        pic: "images/makena.jpg",
        bio: "nature lover 🌿 | peaceful soul"
    },
    {
        name: "Ojin oklawa",
        pic: "images/ojin oklawa.jpg",
        bio: "work hard 💻 | stay humble"
    },
    {
        name: "Tanay Rait",
        pic: "images/tanay rait.jpg",
        bio: "coding life 💻 | building dreams "
    }, 

    {
        name: "Kareena Kapoor",
        pic: "images/kareena kapoor.jpg",
        bio: "style icon 💎 | timeless elegance"
    },
    {
        name: "Kiara Advani",
        pic: "images/kiara advani.jpg",
        bio: "grace & glam ✨ | shining bright"
    },
    {
        name: "Paris Hilton",
        pic: "images/Paris_Hilton.jpg",
        bio: "living luxury 💅 | iconic vibes"
    },
    {
        name: "Ranvir Kapoor",
        pic: "images/ranvir kapoor.jpg",
        bio: "passion & performance 🎬"
    }
];


let track = document.querySelector(".track");
let inp = document.querySelector(".inp");


function showUsers(arr) {
    if (arr.length === 0) {
        track.innerHTML = "<p style='color:white'>No users found 😢</p>";
        return;
    }

    let html = arr.map(user => `
        <div class="side">
            <div class="card">
                <img src="${user.pic}" class="bg-img" />
                <div class="blurred-layer"></div>
                <div class="content">
                    <h3>${user.name}</h3>
                    <p>${user.bio}</p>
                </div>
            </div>
        </div>
    `).join("");

    track.innerHTML = html;  
}

showUsers(users);

function debounce(fn, delay) {
    let timer;
    return function () {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, arguments), delay);
    };
}


function handleSearch() {
    let value = inp.value.toLowerCase().trim();

    let filtered = users.filter(user =>
        user.name.toLowerCase().includes(value)
    );

    showUsers(filtered);
}

inp.addEventListener("input", debounce(handleSearch, 300));