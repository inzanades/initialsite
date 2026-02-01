# Inzana — Static personal site

This is a minimal static site scaffold optimized for a read-only experience where only the owner adds content.

Features:
- Sidebar navigation: "What I'm up to", "My blogs", "Where I've been".
- Commenting via Utterances (GitHub Issues) on post pages.
- Corner audio player titled "What I'm currently listening to" (owner can paste an mp3 URL).
- Dark forest theme (dark green accent).

How to use
1. Create a GitHub repository (public). Push this folder as the repo root.

2. Host on GitHub Pages (free):

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin git@github.com:YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Then enable GitHub Pages in the repository settings (use `main` branch / root). Your site will be available at `https://YOUR-USERNAME.github.io/YOUR-REPO/` or `https://YOUR-USERNAME.github.io/` for a special username repo.

3. Enable comments (Utterances):
- Go to https://utteranc.es/ and follow install instructions, or keep the script in `posts/sample-post.html` and replace `repo="USERNAME/REPO"` with your `username/repo`.
- Utterances uses GitHub Issues as comment threads.

4. Set the audio player (owner only):
- Paste a direct mp3 URL into the input in the corner and click "Set". The audio will play for visitors. You can host an mp3 in the repo and reference it, or use an external direct URL.

Free domain options
- GitHub Pages subdomain (`username.github.io`) — recommended and free.
- If you want a custom domain, you can use a free provider (availability varies), but I recommend the GitHub Pages subdomain to avoid extra setup.

Local preview

```bash
# from the project root
python3 -m http.server 8000
# then open http://localhost:8000
```

Next steps I can do for you
- Update `posts/` with more posts and prefill metadata.
- Replace the Utterances `repo` value and test comments setup.
- Configure a GitHub Actions workflow to auto-deploy.
