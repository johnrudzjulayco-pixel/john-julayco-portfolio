================================================================================
JOHN RODULF JULAYCO — EXECUTIVE CX & ESCALATION PORTFOLIO
Deployment Guide for GitHub Pages & Google Sites
================================================================================

INCLUDED FILES FOR HOSTING & EMBEDDING
--------------------------------------------------------------------------------
1. index.html
   The complete, standalone portfolio webpage (HTML5, CSS3, and interactive
   JavaScript—no build step or Node.js server required).

2. assets/aistudio/image_6f8b4dda.png
   Your studio portrait image referenced by index.html using a relative path
   (./assets/aistudio/image_6f8b4dda.png).

3. .nojekyll
   An empty configuration file that tells GitHub Pages to serve your static
   files directly without Jekyll processing.

4. GOOGLE_SITES_IFRAME_SNIPPET.html
   Ready-to-use responsive iframe code for embedding your hosted portfolio
   inside Google Sites.

5. README_GOOGLE_SITES.txt
   This step-by-step setup guide.


================================================================================
PART 1: PUBLISH THE PORTFOLIO ON GITHUB PAGES
================================================================================

Step 1: Create a GitHub Repository
  1. Sign in to your GitHub account at https://github.com
  2. Click the "+" icon in the top-right corner and select "New repository".
  3. Enter a repository name (for example: portfolio).
  4. Set the repository visibility to "Public" (required for free GitHub Pages).
  5. Click "Create repository".

Step 2: Upload Your Portfolio Files
  1. On your new repository page, click "uploading an existing file" (or click
     "Add file" -> "Upload files").
  2. Unzip your downloaded project ZIP on your computer.
  3. Drag and drop the following items from the unzipped folder directly into
     the GitHub upload area:
       - index.html
       - assets/ (keep the entire "assets" folder and its subfolders intact)
       - .nojekyll (if hidden files are visible on your system)
     Note: Keep the exact folder structure so index.html sits at the root of
     the repository and the portrait remains inside assets/aistudio/.
  4. Scroll down, enter a commit message (e.g., "Publish portfolio"), and click
     "Commit changes".

Step 3: Enable GitHub Pages
  1. In your GitHub repository, click "Settings" in the top tab bar.
  2. In the left sidebar, click "Pages".
  3. Under "Build and deployment" -> "Source", select "Deploy from a branch".
  4. Under "Branch", select "main" and "/ (root)", then click "Save".
  5. Wait 1 to 2 minutes and refresh the Settings -> Pages screen.
  6. A banner will appear at the top showing your live URL, such as:
       https://your-username.github.io/portfolio/
  7. Open that URL in a new browser tab to verify that your portrait image,
     flashlight hero, case study modal, skills selector, and copy buttons all
     work properly.


================================================================================
PART 2: UPDATE THE GOOGLE SITES EMBED SNIPPET
================================================================================

  1. Open GOOGLE_SITES_IFRAME_SNIPPET.html in any text editor (Notepad, TextEdit,
     or VS Code).
  2. Find the placeholder URL inside the <iframe ... src="..."> attribute:
       https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPO-NAME/
  3. Replace that placeholder with your live GitHub Pages URL from Part 1
     (include https:// and the trailing slash /).
     Example:
       src="https://johnjulayco.github.io/portfolio/"
  4. Save the file or select and copy the entire contents of
     GOOGLE_SITES_IFRAME_SNIPPET.html.


================================================================================
PART 3: EMBED THE PORTFOLIO INTO GOOGLE SITES
================================================================================

Option A: Embed Using the Responsive Code Snippet (Recommended)
  1. Open your Google Site at https://sites.google.com
  2. Navigate to the page where you want your portfolio to appear.
  3. In the right-hand panel, click "Insert" -> "Embed".
  4. Switch to the "Embed code" tab.
  5. Paste the updated contents of GOOGLE_SITES_IFRAME_SNIPPET.html into the
     code box.
  6. Click "Next", preview the portfolio, and click "Insert".
  7. Resize the embed block in the Google Sites editor:
       - Drag the left and right handles to span the full page width.
       - Drag the bottom handle downward to give the iframe generous vertical
         height (or match the full viewport).
  8. Click "Preview" (top toolbar) and check Desktop, Tablet, and Mobile views.
  9. Click "Publish" in the top-right corner of Google Sites when ready.

Option B: Direct URL Embed (Alternative)
  1. In Google Sites, click "Insert" -> "Embed".
  2. Stay on the "By URL" tab.
  3. Paste your live GitHub Pages URL (e.g., https://your-username.github.io/portfolio/).
  4. Select "Whole page" when prompted and click "Insert".
  5. Stretch the embedded frame across the full width and height, then Publish.


================================================================================
TROUBLESHOOTING CHECKLIST
================================================================================
- Image does not appear:
  Verify that assets/aistudio/image_6f8b4dda.png was uploaded inside the
  assets/aistudio/ folder alongside index.html.
- 404 Page Not Found on GitHub Pages:
  Wait 2-3 minutes after enabling GitHub Pages, confirm index.html is at the
  root of the "main" branch (not inside a subfolder), and ensure the repository
  is set to Public.
- Scrollbar or height feels tight in Google Sites:
  Drag the bottom edge of the Embed element lower inside the Google Sites
  editor, or increase the min-height value inside GOOGLE_SITES_IFRAME_SNIPPET.html.
================================================================================
