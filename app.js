window.onload = function() {
    let currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        window.location.href = "login.html"; 
    } else {
        renderHome(); 
    }
};

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

function renderHome() {
    let main = document.getElementById("main");
    let allPosts = JSON.parse(localStorage.getItem("all_posts") || "[]");
    let currentUser = localStorage.getItem("currentUser");

    let postsHTML = "";

    if (allPosts.length === 0) {
        postsHTML = "<h3 style='text-align:center; color:gray; margin-top:20px;'>No posts yet. Be the first to post!</h3>";
    } else {
        allPosts.forEach(post => {
            let actionBtns = post.author === currentUser 
                ? `
                <div style="float:right;">
                    <i class="fa-solid fa-pen-to-square" onclick="editPost(${post.id})" style="color:blue; cursor:pointer; margin-right:10px;" title="Edit"></i>
                    <i class="fa-solid fa-trash" onclick="deletePost(${post.id})" style="color:red; cursor:pointer;" title="Delete"></i>
                </div>
                ` 
                : "";

            let imageHTML = post.image ? `<img src="${post.image}" style="width:100%; max-height:300px; object-fit:cover; border-radius:10px; margin-top:10px;">` : "";

            postsHTML += `
                <div class="post" style="background:white; padding:20px; border-radius:10px; margin-bottom:20px; box-shadow:0 3px 10px rgba(0,0,0,0.1);">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <h3 style="color:#423cc0;">${post.author}</h3>
                        ${actionBtns} 
                    </div>
                    <h4 style="margin-top:5px;">${post.title}</h4>
                    <p>${post.content}</p>
                    
                    <small style="display:block; margin-top:10px; color:gray;">${post.date}</small>
                    <hr style="margin:10px 0; border:0; border-top:1px solid #eee;">
                    <div style="cursor:pointer;" onclick="likePost(${post.id})">
                        <i class="fa-solid fa-heart" style="color:${post.likes > 0 ? 'red' : 'gray'};"></i> 
                        <span>${post.likes} Likes</span>
                    </div>
                </div>
            `;
        });
    }

    main.innerHTML = `
        <header>
             <ul>
                <li><a href="#" class="active" onclick="renderHome()">FEED</a></li>
                <li><a href="#" onclick="profile()">PROFILE</a></li>
             </ul>
        </header>
        <section class="create-post">
            <i class="fa-solid fa-circle-user" style="font-size:30px; color:#423cc0;"></i>
            <input type="text" placeholder="What's on your mind?" onclick="post()" readonly>
            <i class="fa-solid fa-plus" onclick="post()" style="cursor:pointer; background:#423cc0; color:white; padding:8px; border-radius:50%;"></i>
        </section>
        <section id="feed" class="feed-section">${postsHTML}</section>
    `;
}

function post() {
    let main = document.getElementById("main");
    main.innerHTML = `
        <div class="post-form-container" style="background:white; padding:30px; border-radius:15px; box-shadow:0 4px 20px rgba(0,0,0,0.1); max-width:600px; margin:auto;">
            <h2 style="color:#423cc0; text-align:center; margin-bottom:20px;">Create New Post</h2>
            
            <input type="text" id="title" placeholder="Post Title" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #ddd; border-radius:8px;">
            
            <textarea id="content" rows="5" placeholder="What's on your mind?" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #ddd; border-radius:8px;"></textarea>
            
            <input type="text" id="imageUrl" placeholder="Image URL (Optional)" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #ddd; border-radius:8px;">
            
            <div style="display:flex; gap:10px;">
                <button id="addPostBtn" style="flex:1; padding:12px; background:#423cc0; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:bold;">Post</button>
                <button onclick="renderHome()" style="flex:1; padding:12px; background:#ddd; color:black; border:none; border-radius:8px; cursor:pointer;">Cancel</button>
            </div>
        </div>
    `;

    document.getElementById("addPostBtn").addEventListener("click", function () {
        let currentUser = localStorage.getItem("currentUser");
        let title = document.getElementById("title").value;
        let content = document.getElementById("content").value;
        let image = document.getElementById("imageUrl").value;

        if(title === "" || content === ""){
            alert("Title and Content are required!");
            return;
        }

        let allPosts = JSON.parse(localStorage.getItem("all_posts") || "[]");
        
        let newPost = {
            id: Date.now(),
            author: currentUser,
            title: title,
            content: content,
            image: image,
            likes: 0,
            date: new Date().toLocaleString()
        };

        allPosts.unshift(newPost); 
        localStorage.setItem("all_posts", JSON.stringify(allPosts));

        alert("Post added successfully!");
        renderHome(); 
    });
}

function editPost(id) {
    let allPosts = JSON.parse(localStorage.getItem("all_posts") || "[]");
    let postToEdit = allPosts.find(p => p.id === id);

    if (!postToEdit) return;

    let main = document.getElementById("main");
    main.innerHTML = `
        <div class="post-form-container" style="background:white; padding:30px; border-radius:15px; box-shadow:0 4px 20px rgba(0,0,0,0.1); max-width:600px; margin:auto;">
            <h2 style="color:#423cc0; text-align:center; margin-bottom:20px;">Edit Post</h2>
            
            <label>Title:</label>
            <input type="text" id="edit-title" value="${postToEdit.title}" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #ddd; border-radius:8px;">
            
            <label>Content:</label>
            <textarea id="edit-content" rows="5" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #ddd; border-radius:8px;">${postToEdit.content}</textarea>
            
            <label>Image URL:</label>
            <input type="text" id="edit-image" value="${postToEdit.image || ''}" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #ddd; border-radius:8px;">
            
            <div style="display:flex; gap:10px;">
                <button id="updateBtn" style="flex:1; padding:12px; background:#423cc0; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:bold;">Update Post</button>
                <button onclick="renderHome()" style="flex:1; padding:12px; background:#ddd; color:black; border:none; border-radius:8px; cursor:pointer;">Cancel</button>
            </div>
        </div>
    `;

    document.getElementById("updateBtn").addEventListener("click", function() {
        let newTitle = document.getElementById("edit-title").value;
        let newContent = document.getElementById("edit-content").value;
        let newImage = document.getElementById("edit-image").value;

        if (newTitle === "" || newContent === "") {
            alert("Title and Content cannot be empty!");
            return;
        }

        let postIndex = allPosts.findIndex(p => p.id === id);
        allPosts[postIndex].title = newTitle;
        allPosts[postIndex].content = newContent;
        allPosts[postIndex].image = newImage;

        localStorage.setItem("all_posts", JSON.stringify(allPosts));

        alert("Post Updated Successfully!");
        renderHome(); 
    });
}

function likePost(id) {
    let allPosts = JSON.parse(localStorage.getItem("all_posts") || "[]");
    let post = allPosts.find(p => p.id === id);
    
    if (post) {
        post.likes += 1;
        localStorage.setItem("all_posts", JSON.stringify(allPosts));
        
        let mainContent = document.getElementById("main").innerHTML;
        if(mainContent.includes("Your Posts")) {
            profile();
        } else {
            renderHome();
        }
    }
}

function deletePost(id) {
    if(confirm("Are you sure you want to delete this post?")) {
        let allPosts = JSON.parse(localStorage.getItem("all_posts") || "[]");
        let newPosts = allPosts.filter(p => p.id !== id);
        
        localStorage.setItem("all_posts", JSON.stringify(newPosts));
        
        let mainContent = document.getElementById("main").innerHTML;
        if(mainContent.includes("Your Posts")) {
            profile();
        } else {
            renderHome();
        }
    }
}

function profile() {
    let username = localStorage.getItem("currentUser");
    if (!username) return;
    
    let data = JSON.parse(localStorage.getItem(username));
    let posts = JSON.parse(localStorage.getItem("all_posts") || "[]");
    let userPosts = posts.filter(p => p.author === username);

    let main = document.getElementById("main");
    let postsHTML = "";

    if (userPosts.length === 0) {
        postsHTML = "<p style='color:gray; text-align:center; padding:20px;'>You haven't posted anything yet.</p>";
    } else {
        userPosts.forEach(post => {
            let actionBtns = `
                <div style="float:right;">
                    <i class="fa-solid fa-pen-to-square" onclick="editPost(${post.id})" style="color:blue; cursor:pointer; margin-right:10px;"></i>
                    <i class="fa-solid fa-trash" onclick="deletePost(${post.id})" style="color:red; cursor:pointer;"></i>
                </div>`;

            let imageHTML = post.image ? `<img src="${post.image}" style="width:100%; max-height:200px; object-fit:cover; margin-top:10px; border-radius:5px;">` : "";
            
            postsHTML += `
                <div style="margin-bottom:15px; padding:15px; border:1px solid #ddd; border-radius:10px; background:white;">
                    ${actionBtns}
                    <h3>${post.title}</h3>
                    <p>${post.content}</p>
                    ${imageHTML}
                    <small style="display:block; margin-top:10px; color:gray;">${post.date}</small>
                    <span style="color:red;">❤️ ${post.likes} Likes</span>
                </div>
            `;
        });
    }

    let displayName = data ? data.username : username;
    let displayEmail = data ? data.email : "Email not found";
    let displayDob = data ? data.dob : "N/A";
    let displayGender = data ? data.gender : "N/A";

    main.innerHTML = `
    <div class="profile-container" style="width:95%; margin:auto;">
        <div style="width:100%; height:200px; background: linear-gradient(90deg,#a431d3,#423cc0); border-radius: 15px 15px 0 0;"></div>

        <div style="background:white; padding:20px; border-radius:0 0 15px 15px; margin-top:-60px; box-shadow:0 4px 15px rgba(0,0,0,0.15); text-align:center;">
            <img src="./pic/12.jpg" style="width:120px; height:120px; border-radius:50%; border:5px solid white; margin-top:-60px; object-fit:cover; background:white;">
            
            <h2 style="font-size:26px; margin-top:15px; color:#423cc0;">${displayName}</h2>
            <p style="font-size:14px; color:#666;">${displayEmail}</p>

            <div style="margin-top:20px; text-align:left; padding:0 20px;">
                <p style="margin:6px 0;"><strong>Birthday:</strong> ${displayDob}</p>
                <p style="margin:6px 0;"><strong>Gender:</strong> ${displayGender}</p>
            </div>

            <button onclick="renderHome()" style="margin-top:20px; padding:10px 25px; background:#423cc0; color:white; border:none; border-radius:20px; cursor:pointer;">
                Back to Feed
            </button>
        </div>

        <div style="margin-top:20px; padding:20px; background:white; border-radius:15px;">
            <h2 style="color:#423cc0; margin-bottom:15px;">Your Posts</h2>
            ${postsHTML}
        </div>
    </div>`;
}

let searchInput = document.querySelector(".search-bar input");
if(searchInput){
    searchInput.addEventListener("input", function() {
        let query = this.value.toLowerCase();
        let allPosts = JSON.parse(localStorage.getItem("all_posts") || "[]");
        
        let filteredPosts = allPosts.filter(post => 
            post.title.toLowerCase().includes(query) ||
            post.content.toLowerCase().includes(query) ||
            post.author.toLowerCase().includes(query)
        );

        let feedSection = document.getElementById("feed");
        if(feedSection) {
             let html = "";
             filteredPosts.forEach(post => {
                let imageHTML = post.image ? `<img src="${post.image}" style="width:100%; max-height:300px; object-fit:cover; border-radius:10px; margin-top:10px;">` : "";
                html += `
                    <div class="post" style="background:white; padding:20px; border-radius:10px; margin-bottom:20px; box-shadow:0 3px 10px rgba(0,0,0,0.1);">
                        <h3>${post.author}</h3>
                        <h4>${post.title}</h4>
                        <p>${post.content}</p>
                        ${imageHTML}
                        <small style="display:block; margin-top:10px; color:gray;">${post.date}</small>
                    </div>
                `;
             });
             feedSection.innerHTML = html;
        }
    });
}   