# House of Kingdom Family Church - Professional Website

A comprehensive, feature-rich website for House of Kingdom Family Church, built with modern web technologies and professional design principles.

---

## 🎯 Features Overview

### Core Pages
1. **index.html** - Home page with hero section, announcements, ministries overview
2. **about.html** - Church mission, vision, values, and history
3. **services.html** - Service times, descriptions, and check-in options
4. **devotional.html** - Daily devotionals with filtering and subscription options
5. **quiz.html** - Interactive Bible knowledge quiz with score tracking
6. **events.html** - Upcoming events with details and registration options
7. **ministries.html** - Detailed ministry descriptions and involvement opportunities
8. **contact.html** - Contact form, location map, and department contacts
9. **prayer-requests.html** - Prayer request submission and community prayer display
10. **giving.html** - Online donation options, fund breakdown, tithing information
11. **attendance.html** - QR code check-in and manual attendance forms
12. **qr-generator.html** - Standalone tool for generating custom QR codes

---

## 💻 Files Included

### Web Files
- **index.html** - Main homepage
- **about.html** - About the church
- **services.html** - Service times and details
- **devotional.html** - Daily devotionals
- **events.html** - Event listings
- **ministries.html** - Ministry information
- **quiz.html** - Bible quiz
- **contact.html** - Contact page
- **prayer-requests.html** - Prayer requests
- **giving.html** - Giving/donations
- **attendance.html** - Attendance check-in
- **qr-generator.html** - QR code generator (standalone utility)

### Styling & Scripts
- **styles.css** - Complete responsive styling with color scheme
- **script.js** - Functionality for all interactive features

### Documentation
- **README.md** - This file

---

## 🎨 Design Features

### Professional Design Elements
- **Color Scheme**: Primary Blue (#1e40af), Accent Red (#dc2626), Highlight Gold (#f59e0b)
- **Typography**: Clean, modern sans-serif fonts
- **Spacing**: Consistent padding and margins for professional appearance
- **Responsive Design**: Fully mobile-friendly across all devices
- **Accessibility**: High contrast colors, semantic HTML, form labels

### User Experience
- Smooth scrolling navigation
- Hover effects and transitions
- Loading animations
- Mobile hamburger menu
- Consistent footer across all pages
- Social media links integration

---

## 🔧 Key Functionality

### 1. Daily Devotional
- 5 built-in devotionals rotating based on date
- Category filtering (faith, love, strength)
- Subscribe option for email delivery
- Each includes: Scripture, reflection, and prayer

### 2. Bible Quiz
- 8 comprehensive Bible questions
- Multiple-choice format
- Score calculation and breakdown
- Score history tracking in browser
- Detailed explanations for each question

### 3. Attendance Check-in
- QR code for quick mobile check-in
- Manual check-in form as backup
- Service selection (Sunday AM/PM, Wednesday, Friday)
- Visitor status tracking
- Prayer request integration
- Today's check-in display

### 4. Prayer Requests
- Community prayer request submission
- Private prayer option
- Prayer category organization
- Public sharing option
- Prayer history display
- Prayer resources section

### 5. Events Management
- Upcoming events with dates
- Event descriptions and details
- Registration links
- Event-specific information

### 6. Online Giving
- Secure giving form
- Multiple giving options (one-time, recurring)
- Fund allocation (general, missions, building, etc.)
- Payment method selection
- Giving fund breakdown display
- Tithing information and resources

### 7. Ministries
- 6 major ministry descriptions
- Get involved calls-to-action
- Meeting times and leaders
- Contact information

### 8. QR Code Generator
- Attendance QR codes
- Custom URL codes
- Contact information (vCard)
- Event details
- Quick presets for common uses
- Download in PNG/JPG
- Print functionality

---

## 🚀 How to Use

### Basic Setup
1. Upload all files to your web hosting
2. Ensure all files are in the same directory
3. Open index.html in your browser
4. Test all links and functionality

### Navigation
- Click on navigation items to move between pages
- Mobile users: Click hamburger menu (☰) for navigation
- All pages include home link and footer navigation

### Customization

#### Church Information
Edit these files to add your church details:
- **All files**: Search for "House of Kingdom Family Church" and replace
- **All files**: Search for contact info and replace with your details
- **All files**: Replace address "123 Faith Street, Kingdom City, ST 12345"

#### Colors
Edit `styles.css` - Look for `:root` section:
```css
:root {
    --primary-color: #1e40af;      /* Main color */
    --secondary-color: #dc2626;    /* Accent color */
    --accent-color: #f59e0b;       /* Highlight color */
}
```

#### Devotionals
Edit `script.js` - The `devotionals` array contains devotional content

#### Quiz Questions
Edit `script.js` - The `quizQuestions` array contains quiz content

#### Staff Information
Edit `index.html` and `about.html` - Update staff cards with real names and positions

#### Service Times
Edit `services.html` - Update service times and descriptions

### Adding New Features

#### New Page
1. Create new HTML file with same header/footer structure
2. Include navigation items in navbar
3. Link from other pages
4. Include `script.js` at end

#### New Ministry
1. Edit `ministries.html`
2. Add new ministry-detail-card div
3. Update icon, name, description, meeting times
4. Add contact information

#### New Event
1. Edit `events.html`
2. Add new event-card with date and details
3. Update event information

---

## 📱 Mobile Optimization

All pages are fully responsive:
- **Desktop**: Full layout with all features
- **Tablet**: Optimized grid layouts
- **Mobile**: Single column layout, large buttons
- Touch-friendly buttons and links
- Mobile hamburger menu for navigation

---

## 🔒 Data Storage

The website uses browser local storage for:
- **Attendance records** - Check-ins stored locally
- **Quiz scores** - Last 10 scores saved
- **Prayer requests** - Submitted requests
- **Contact messages** - Form submissions
- **Giving records** - Donation history

⚠️ **Note**: Local storage is device-specific. Data persists only on that browser/device.

---

## 🌐 External Resources

The website uses these CDN resources:
- **Font Awesome** - Icons (v6.4.0)
- **QR Code Library** - QR code generation
- **Google Fonts** - Typography

These are loaded via CDN, so you need internet connection for full functionality.

---

## 📧 Recommended Customizations

1. **Replace all placeholder content**
   - Pastor names and bios
   - Service times
   - Contact information
   - Ministry details

2. **Add your photos**
   - Replace placeholder icons with actual staff photos
   - Add building/sanctuary photos to pages
   - Update hero section image

3. **Integrate with actual services**
   - Connect giving to real payment processor (Giving.com, PayPal, etc.)
   - Link QR codes to actual check-in system
   - Set up email for prayer requests
   - Connect contact form to email service

4. **Set up analytics**
   - Add Google Analytics
   - Track visitor behavior
   - Monitor popular pages

5. **Social media integration**
   - Update social media links
   - Add social media feeds
   - Create shareable content

---

## 🔐 Security Recommendations

1. **For Production**:
   - Move contact form processing to backend server
   - Implement proper authentication for admin features
   - Use HTTPS for all pages
   - Validate all form inputs

2. **For Giving**:
   - Integrate with PCI-compliant payment processor
   - Don't store sensitive payment information
   - Use secure, encrypted transmission

3. **Data Privacy**:
   - Add privacy policy page
   - Comply with email/contact regulations
   - Clear local storage after data export

---

## 🛠️ Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

---

## 📊 Performance Tips

1. **Images**: Optimize service photos for web (compress, right size)
2. **Caching**: Enable browser caching on your hosting
3. **CDN**: Consider using CDN for fast loading
4. **Cleanup**: Remove unused files and old content regularly

---

## 🎓 Built With

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript (Vanilla)** - No frameworks required
- **Font Awesome** - Icon library
- **QRCode.js** - QR code generation

---

## 📞 Support & Maintenance

### Regular Updates Needed:
- Event calendar (add/remove events)
- Devotional content (can be automated)
- Staff changes or new ministries
- Seasonal content updates

### Backup Recommendations:
- Back up your files regularly
- Export attendance/prayer request data periodically
- Keep version history of important content

---

## 🎯 Next Steps

1. **Customize** all content with your church details
2. **Test** all forms and links thoroughly
3. **Set up hosting** and domain name
4. **Publish** to your web host
5. **Promote** to your congregation
6. **Gather feedback** and refine design
7. **Maintain** with regular updates

---

## 📝 License

This website template is provided as-is for use by your church. Feel free to customize and modify for your specific needs.

---

## 🙏 Credits

Created for the glory of God and the expansion of His kingdom through House of Kingdom Family Church.

**Version**: 1.0  
**Last Updated**: April 2024

---

For questions or support, contact your web administrator or developer.

"Go therefore and make disciples of all nations..." - Matthew 28:19
