# NGO Website - Quick Setup Guide

## ✅ What You Have

A complete, professional NGO website with **8 beautiful pages**:
- ✨ Home Page with hero section
- 📖 About Us with team information  
- 🎯 Programs with detailed descriptions
- 👥 Get Involved with volunteer/donation options
- 💰 Donate with payment methods
- 🖼️ Gallery with filtering
- 📞 Contact Us with contact form
- 📋 Footer on every page

## 🚀 How to Get Started

### Option 1: Open Locally (Fastest)

1. **Navigate to folder**: Open `NGO` folder on your desktop
2. **Open in browser**: Double-click `index.html`
3. **Done!** Website opens in your default browser

### Option 2: Edit and Customize

1. **Edit any HTML file**: Right-click → "Open with" → Notepad or VS Code
2. **Make changes**: Replace text with your organization's information
3. **Save file**: Press Ctrl+S
4. **Refresh browser**: Press F5 or Ctrl+R to see changes

### Option 3: Upload to Web Hosting

1. **Choose a host**: Netlify, Vercel, GitHub Pages, or traditional hosting
2. **Upload files**: Upload entire NGO folder to hosting
3. **Share link**: Share your website URL with others

## 📝 Important Files to Edit

| File | What to Change |
|------|---|
| `index.html` | Home page content and NGO name |
| `about.html` | Organization info, mission, vision, team |
| `programs.html` | Your programs/projects details |
| `donate.html` | Payment methods, fund allocation |
| `contact.html` | Address, phone, email, social media |
| `style.css` | Colors, fonts, styling |
| `script.js` | Interactive features (optional) |

## 🎨 Quick Customization

### Step 1: Change Organization Name
Open each HTML file, find "Hope & Change NGO" and replace with your NGO name.

**Example locations:**
- Line 11 in every file: `<title>...NGO</title>`
- Line 20-21 in every file: `<div class="nav-logo">...NGO</div>`
- Footer: Multiple places

### Step 2: Change Colors
Edit `style.css` lines 14-24:
```css
:root {
    --primary-color: #667eea;      /* Change this to your brand color */
    --secondary-color: #764ba2;    /* Change this to your secondary color */
    --accent-color: #f5576c;       /* Change this to your accent color */
}
```

Popular color combinations:
- Green NGO: Primary: #27ae60, Secondary: #16a085
- Blue NGO: Primary: #2980b9, Secondary: #3498db  
- Red NGO: Primary: #e74c3c, Secondary: #c0392b

### Step 3: Update Contact Details
Edit `contact.html`:
- Address (Line ~120)
- Phone (Line ~130)
- Email (Line ~140)
- Social media links (Line ~250+)

### Step 4: Update Programs
Edit `programs.html`:
- Replace program names (search "Education Program", "Health Program", etc.)
- Update descriptions
- Change statistics numbers

### Step 5: Add Team Members
Edit `about.html`, duplicate team member cards (around line ~150) and update:
- Name
- Title
- Description
- Background color (optional)

## 📊 File Structure

```
NGO/
├── index.html          ← Start here (Home page)
├── about.html          ← About Us
├── programs.html       ← Your programs
├── get-involved.html   ← Multiple ways to help
├── donate.html         ← Donations page
├── gallery.html        ← Photo gallery
├── contact.html        ← Contact & forms
├── style.css           ← All styling (colors, fonts, layout)
├── script.js           ← Interactive features
└── README.md           ← Full documentation
```

## 💡 Common Edits

### Add New Section
1. Copy existing section HTML
2. Modify the content
3. Add same styling class name

### Change Colors
1. Open `style.css`
2. Find `--primary-color: #667eea;`
3. Replace hex code with your color

### Update Statistics
1. Open `index.html`
2. Find lines with numbers (5000+, 50+, etc.)
3. Change to your actual numbers

### Modify Donation Amounts
1. Open `donate.html`
2. Find donation amount cards
3. Change ₹500, ₹1000, etc. to your amounts

## 🔒 Important Notes

✅ **All files work together** - Keep them in the same folder
✅ **Responsive design** - Works on mobile, tablet, desktop
✅ **No database needed** - Pure HTML/CSS/JavaScript
✅ **Free forever** - No licensing costs
✅ **Easy to host** - Upload to any web server

## ⚠️ Things to Remember

❌ Don't rename files (keep `style.css` and `script.js` names)
❌ Don't move files to different folders
❌ Don't delete any necessary HTML elements
✅ Always keep backups before major changes
✅ Test on mobile before going live
✅ Update contact info regularly

## 🎯 Next Steps

1. **Customize**: Update all organization information
2. **Add images**: Replace placeholder areas with real photos
3. **Test**: View on phone, tablet, desktop
4. **Deploy**: Upload to web hosting
5. **Share**: Promote your website

## 📞 Quick Contact Form Setup

Forms currently show "thank you" message. To actually receive emails:

Option A: Use Formspree (Free)
1. Go to https://formspree.io/
2. Sign up with your email
3. Copy your form endpoint
4. Replace `formspree` references in forms

Option B: Use Netlify Forms (Free)
1. Deploy to Netlify
2. Forms auto-collect submissions
3. View in Netlify dashboard

## 🎓 Learning Path

Want to make advanced changes?
1. Learn HTML basics: https://www.w3schools.com/html/
2. Learn CSS for styling: https://www.w3schools.com/css/
3. Learn JavaScript for interactivity: https://www.w3schools.com/js/
4. Practice by modifying this template

## ✨ Features Explained

| Feature | Location | How it Works |
|---------|----------|---|
| **Responsive** | All files | Automatically adjusts to screen size |
| **Mobile Menu** | `script.js` | Hamburger menu on mobile devices |
| **Form Validation** | `script.js` | Checks email/phone format |
| **Gallery Filter** | `gallery.html` | Filter photos by category |
| **Smooth Scroll** | `script.js` | Smooth navigation between sections |
| **Counter Animation** | `script.js` | Animated number counters on homepage |

## 🚀 Deployment Options

### Free Options:
- **Netlify**: Drag & drop upload, free hosting
- **Vercel**: Perfect for static sites, free
- **GitHub Pages**: Free if you use Git
- **Firebase Hosting**: Google's free hosting

### Paid Options:
- Traditional web hosting: Godaddy, Bluehost, etc.
- Requires FTP upload

### Simplest:
1. Go to https://www.netlify.com
2. Drag & drop NGO folder
3. Your website is LIVE!

## 💬 Example Customization

**Before (Template):**
```html
<h1>Hope & Change NGO</h1>
<p>Together we build a better future</p>
```

**After (Your NGO):**
```html
<h1>Your NGO Name</h1>
<p>Your unique tagline here</p>
```

## 📋 Pre-Launch Checklist

- [ ] Update NGO name on all pages
- [ ] Update contact information
- [ ] Update programs/projects
- [ ] Update team members
- [ ] Change colors to match brand
- [ ] Add real photos
- [ ] Test on phone/tablet/desktop
- [ ] Test all forms
- [ ] Test all links
- [ ] Deploy to web (Netlify/hosting)
- [ ] Share website link
- [ ] Add to social media

## 🎉 You're Ready!

Your professional NGO website is ready to:
- Attract donors
- Recruit volunteers
- Show your impact
- Build credibility
- Reach more people

**Start customizing now!**

---

**Questions?** Read the full `README.md` file for detailed information.

**Last Updated:** 2024
**Version:** 1.0
