let form = document.querySelector(".form-box");
let cardsContainer = document.querySelector(".cards");
let username = form.querySelector(".name");
let role = form.querySelector(".role");
let bio = form.querySelector(".bio");
let photo = form.querySelector(".photo-url");

let usermanager = {
    users: [],

    init: function () {
        this.loadUsers();
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            if (this.validateForm()) this.adduser();
        });

        // clear errors as user types
        [username, role, bio, photo].forEach(inp => {
            inp.addEventListener("input", () => this.clearError(inp));
        });
    },

    // validation helpers
    showError: function(input, msg){
        this.clearError(input);
        const err = document.createElement("div");
        err.className = "error";
        err.style.color = "#f55";
        err.style.fontSize = "12px";
        err.style.marginTop = "6px";
        err.textContent = msg;
        input.parentNode.insertBefore(err, input.nextSibling);
    },

    clearError: function(input){
        const next = input.nextSibling;
        if(next && next.classList && next.classList.contains("error")) next.remove();
    },

    validateForm: function(){
        const nameVal = username.value.trim();
        const roleVal = role.value.trim();
        const bioVal = bio.value.trim();
        const photoVal = photo.value.trim();

        // simple regexes
        const namePattern = /^[A-Za-z\s]{2,50}$/;
        const rolePattern = /^[A-Za-z\s]{2,50}$/;
        const urlPattern = /^(https?:\/\/[^\s]+)$/i;

        let ok = true;

        if(!nameVal || !namePattern.test(nameVal)){
            this.showError(username, "Enter a valid name (letters and spaces, 2-50 chars).");
            ok = false;
        }

        if(!roleVal || !rolePattern.test(roleVal)){
            this.showError(role, "Enter a valid role (letters and spaces).");
            ok = false;
        }

        if(!bioVal || bioVal.length < 10){
            this.showError(bio, "Bio must be at least 10 characters.");
            ok = false;
        }

        if(photoVal && !urlPattern.test(photoVal)){
            this.showError(photo, "Enter a valid URL starting with http:// or https://");
            ok = false;
        }

        return ok;
    },

    loadUsers: function () {
        let saved = localStorage.getItem("users");
        if (saved) {
            this.users = JSON.parse(saved);
            this.users.forEach((user, index) => this.render(user, index));
        }
    },

    renderAll: function () {
        cardsContainer.innerHTML = "";
        this.users.forEach((user, index) => this.render(user, index));
    },

    saveUsers: function () {
        localStorage.setItem("users", JSON.stringify(this.users));
    },

    adduser: function () {
        let user = {
            name: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value
        };
        this.users.push(user);
        this.render(user, this.users.length - 1);
        this.saveUsers();
        form.reset();
    },

    deleteUser: function (index) {
        const DEFAULT = "DELETE";
        const answer = prompt(`Type "${DEFAULT}" to confirm deletion`, "");
        if (answer && answer.trim().toUpperCase() === DEFAULT) {
            this.users.splice(index, 1);
            this.saveUsers();
            this.renderAll();
        }
    },

    render: function (user, index) {
        let card = document.createElement("div");
        card.classList.add("card");
        cardsContainer.appendChild(card);

        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "×";
        deleteBtn.addEventListener("click", () => this.deleteUser(index));
        card.appendChild(deleteBtn);

        let img = document.createElement("img");
        img.classList.add("img");
        img.src = user.photo || "";
        card.appendChild(img);

        let nameEl = document.createElement("h2");
        nameEl.classList.add("h2");
        nameEl.textContent = user.name || "";
        card.appendChild(nameEl);

        let roleEl = document.createElement("h4");
        roleEl.classList.add("h4");
        roleEl.textContent = user.role || "";
        card.appendChild(roleEl);

        let bioEl = document.createElement("p");
        bioEl.classList.add("p");
        bioEl.textContent = user.bio || "";
        card.appendChild(bioEl);
    }
};

usermanager.init();