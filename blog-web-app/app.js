import express from "express";
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let posts = [];

// View posts
app.get("/", (req, res) => {
    res.render("index", { posts });
});

// Create post
app.post("/new", (req, res) => {
    const { author, title, content } = req.body;
    posts.push({
        id: Date.now(),
        author,
        title,
        content,
        createdAt: new Date().toLocaleString()
    });
    res.redirect("/");
});

// Edit post
app.get("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    res.render("edit", { post });
});
app.post("/edit/:id", (req, res) => {
    const { author, title, content } = req.body;
    const post = posts.find(p => p.id == req.params.id);
  
    if (post) 
    {
      post.author = author;
      post.title = title;
      post.content = content;
    }
    res.redirect("/");
});

// Delete post
app.post("/delete/:id", (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.redirect("/");
});

// Start server
app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});