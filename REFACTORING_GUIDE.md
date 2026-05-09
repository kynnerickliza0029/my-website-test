# MFO Website Bootstrap 5 Refactoring Guide

## Overview
This guide outlines the Bootstrap 5 refactoring of the Multi-Faith Organization (MFO) SNSU Del Carmen Campus website. All pages have been restructured to follow proper Bootstrap 5 standards and W3Schools best practices.

---

## Key Improvements Made

### 1. **NAVBAR - Fully Responsive Bootstrap Navbar**

✅ **What Changed:**
- Implemented Bootstrap's `navbar navbar-expand-lg navbar-dark bg-primary sticky-top` classes
- Added hamburger menu toggle (`navbar-toggler`) for mobile devices
- Organized navigation links in proper Bootstrap structure
- Made navbar sticky for better UX

✅ **Structure:**
```html
<nav class="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
    <div class="container-fluid px-4">
        <!-- Brand -->
        <a class="navbar-brand fw-bold" href="index.html">
            <span class="badge bg-danger me-2">MFO</span>Multi Faith Organization
        </a>
        
        <!-- Hamburger Toggle -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
                data-bs-target="#navbarNav">...</button>
        
        <!-- Navigation Links -->
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
                <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
                <!-- etc -->
            </ul>
        </div>
    </div>
</nav>
```

✅ **Mobile Responsive:** The hamburger menu automatically appears on screens < 992px

---

### 2. **HERO SECTION - Centered & Responsive**

✅ **What Changed:**
- Used Bootstrap container and row/column system
- Proper centering with `row justify-content-center`
- Applied Bootstrap spacing utilities (py-5)
- Clear visual hierarchy

✅ **Structure:**
```html
<section class="hero-section py-5 text-white text-center">
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <h1 class="display-4 fw-bold mb-3">Multi Faith Organization</h1>
                <p class="lead mb-4 fs-5">Subtitle text...</p>
                <a href="contact.html" class="btn btn-danger btn-lg">Join Us Today</a>
            </div>
        </div>
    </div>
</section>
```

✅ **Responsive:** Content scales properly from mobile to desktop

---

### 3. **CONTENT GRID SECTION - Proper Bootstrap 3-Column Layout**

✅ **What Changed:**
- Used Bootstrap's responsive grid system: `row g-4` with `col-md-6 col-lg-4`
- Cards stack to 1 column on mobile, 2 on tablets, 3 on desktop
- Applied `card h-100` for equal height cards
- Added `d-flex flex-column` for proper button alignment

✅ **Structure:**
```html
<section class="py-5 bg-light">
    <div class="container">
        <div class="row g-4">
            <!-- Card 1 -->
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm border-0 overflow-hidden">
                    <img src="..." class="card-img-top" alt="...">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold">Title</h5>
                        <p class="card-text text-muted flex-grow-1">Description</p>
                        <a href="#" class="btn btn-primary btn-sm align-self-start">Learn More</a>
                    </div>
                </div>
            </div>
            <!-- Card 2 & 3 follow same pattern -->
        </div>
    </div>
</section>
```

✅ **Responsive Breakpoints:**
- Mobile: 1 column
- Tablet (md): 2 columns
- Desktop (lg): 3 columns

---

### 4. **ABOUT SECTION - Improved Spacing & Bootstrap Typography**

✅ **What Changed:**
- Used Bootstrap's typography classes: `display-5`, `fw-bold`, `lead`, `text-muted`
- Implemented `row align-items-center g-4` for proper alignment
- Applied Bootstrap list group styling

✅ **Key Bootstrap Classes Used:**
- `display-5` - Large headings
- `fw-bold` - Font weight utilities
- `mb-3`, `mb-4` - Margin utilities
- `text-muted` - Gray text color
- `lead` - Larger paragraph text
- `col-lg-6` - Column sizing

---

### 5. **FOOTER - 2-Column Bootstrap Grid Layout**

✅ **What Changed:**
- Converted footer to proper Bootstrap 2-column grid
- Left column: Contact Information
- Right column: Quick Links
- Stacks to 1 column on mobile (col-md-6 becomes full width)

✅ **Structure:**
```html
<footer class="bg-dark text-white py-5">
    <div class="container">
        <!-- 2-Column Grid -->
        <div class="row g-4 mb-4">
            <!-- Column 1: Contact Info -->
            <div class="col-md-6">
                <h5 class="fw-bold mb-3">Contact Information</h5>
                <p><strong>Organization:</strong> Multi-Faith Student Organization (MFO)</p>
                <!-- etc -->
            </div>
            
            <!-- Column 2: Quick Links -->
            <div class="col-md-6">
                <h5 class="fw-bold mb-3">Quick Links</h5>
                <ul class="list-unstyled">
                    <li><a href="index.html">Home</a></li>
                    <!-- etc -->
                </ul>
            </div>
        </div>
        
        <!-- Divider & Footer Bottom -->
        <hr class="my-4 border-secondary">
        <div class="row">
            <div class="col-12 text-center">
                <p class="text-white-50 mb-0">Copyright text...</p>
            </div>
        </div>
    </div>
</footer>
```

✅ **Mobile Responsive:** Stacks to single column on small screens

---

## Bootstrap 5 Utilities Used Throughout

### Spacing Classes
- `py-5` - Padding top & bottom
- `mb-3`, `mb-4` - Margin bottom
- `p-5` - Padding all sides
- `g-4` - Gap between grid columns

### Typography Classes
- `display-4`, `display-5` - Large headings
- `fw-bold` - Font weight 700
- `lead` - Larger text for intros
- `text-muted` - Gray color
- `text-white-50` - Semi-transparent white

### Color Classes
- `bg-light` - Light gray background
- `bg-primary` - Bootstrap blue background
- `bg-dark` - Dark background
- `text-white` - White text
- `text-center` - Center text

### Layout Classes
- `container`, `container-fluid` - Max-width wrappers
- `row`, `col-*` - Grid system
- `d-flex`, `align-items-center` - Flexbox utilities
- `justify-content-center` - Center content
- `h-100` - Full height
- `overflow-hidden` - Hide overflow

### Card Classes
- `card` - Card container
- `card-img-top` - Image at top
- `card-body` - Body section
- `card-title`, `card-text` - Typography
- `shadow-sm`, `border-0` - Effects

### Button Classes
- `btn btn-primary` - Primary button
- `btn btn-danger` - Danger/red button
- `btn btn-light` - Light button
- `btn-lg` - Large button
- `btn-sm` - Small button

---

## Files Provided (Refactored)

1. **index-refactored.html** - Home/Main page with hero, grid, about, mission/vision, footer
2. **about-refactored.html** - About page with improved layout, values section
3. **programs-refactored.html** - Programs page with 6-card grid
4. **members-refactored.html** - Members page with 4-card leadership team grid

---

## How to Implement

### Option 1: Direct Replacement
1. Backup your current files
2. Replace the old files with the refactored versions:
   - `index.html` ← `index-refactored.html`
   - `about.html` ← `about-refactored.html`
   - `programs.html` ← `programs-refactored.html`
   - `members.html` ← `members-refactored.html`

### Option 2: Gradual Migration
1. Test one refactored page first
2. Check for any custom styling conflicts in your `styles.css`
3. Apply to other pages as needed

---

## Responsive Design Summary

All pages now follow this responsive pattern:

| Device | Breakpoint | Navbar | Cards | Footer |
|--------|-----------|--------|-------|--------|
| Mobile | < 576px | Hamburger | 1 col | 1 col |
| Tablet | 768px-991px | Hamburger | 2 col | 1 col |
| Desktop | ≥ 992px | Expanded | 3 col | 2 col |

---

## Bootstrap 5 CDN Links Required

Make sure each HTML file includes:

```html
<!-- Bootstrap 5 CSS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Your Custom CSS -->
<link rel="stylesheet" href="styles.css">

<!-- At end of body -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
```

---

## What Stays the Same

✅ MFO branding and theme  
✅ All original content  
✅ Color scheme and styling  
✅ Your custom CSS file (`styles.css`)  
✅ Your JavaScript file (`script.js`)  

---

## W3Schools Bootstrap Reference

For more Bootstrap 5 information, refer to:
- **W3Schools Bootstrap Tutorial:** https://www.w3schools.com/bootstrap5/
- **Bootstrap Official Docs:** https://getbootstrap.com/docs/5.3/
- **Bootstrap Grid System:** https://www.w3schools.com/bootstrap5/bootstrap_grid.php
- **Bootstrap Cards:** https://www.w3schools.com/bootstrap5/bootstrap_cards.php
- **Bootstrap Navbar:** https://www.w3schools.com/bootstrap5/bootstrap_navbar.php

---

## Quality Checklist

✅ Fully responsive navbar with hamburger menu  
✅ Hero section properly centered  
✅ 3-column grid on desktop, 2 on tablet, 1 on mobile  
✅ Cards with equal heights and proper spacing  
✅ Bootstrap 2-column footer that stacks on mobile  
✅ Consistent Bootstrap utilities throughout  
✅ Proper semantic HTML structure  
✅ W3Schools standards compliance  
✅ All original content preserved  
✅ Ready for school HCI activity requirements  

---

**Last Updated:** May 9, 2026  
**Bootstrap Version:** 5.3.0  
**Organization:** Multi-Faith Student Organization (MFO) - SNSU Del Carmen Campus
