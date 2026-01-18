# Brain Pages - Deployment Checklist

## Pre-Deployment

- [ ] All 6 templates created and tested
- [ ] controller.js verified and working
- [ ] CSS styles applied and responsive
- [ ] README.md documentation complete
- [ ] PROJECT_SUMMARY.md documentation complete

## Files Included

### Pages (6 templates)
- [ ] pages/landing.html
- [ ] pages/landing-thankyou.html
- [ ] pages/sales.html
- [ ] pages/sales-thankyou.html
- [ ] pages/webinar.html
- [ ] pages/course.html

### Assets
- [ ] css/style.css
- [ ] js/controller.js
- [ ] index.html (template hub)

### Documentation
- [ ] README.md
- [ ] PROJECT_SUMMARY.md
- [ ] DEPLOYMENT_CHECKLIST.md

## Deployment Steps

### Step 1: Choose Platform
- [ ] Netlify (recommended)
- [ ] Cloudflare Pages
- [ ] Custom web server

### Step 2: Upload Files
- [ ] All HTML files uploaded
- [ ] CSS file uploaded
- [ ] JavaScript file uploaded
- [ ] Proper MIME types set

### Step 3: Verify Deployment
- [ ] index.html loads correctly
- [ ] All pages accessible
- [ ] CSS styles applied
- [ ] JavaScript console clear

### Step 4: Test Parameter Injection

Test URL:
```
https://your-domain.com/pages/landing.html?h=Test%20Headline&s=Test%20Sub&o=Test%20Offer&cta=Test%20Button&campaign=test
```

- [ ] Headline displays "Test Headline"
- [ ] Subheadline displays "Test Sub"
- [ ] Offer displays "Test Offer"
- [ ] Button displays "Test Button"
- [ ] Campaign "test" logged in console

### Step 5: Test All Templates

Landing Page:
```
pages/landing.html?h=Welcome&s=Join&o=Free%20Trial&cta=Start&campaign=test
```
- [ ] Form visible and functional
- [ ] Parameters injected correctly

Landing Thank-You:
```
pages/landing-thankyou.html?name=John&email=john@example.com&campaign=test
```
- [ ] Personalized with name
- [ ] Email displayed

Sales Page:
```
pages/sales.html?h=Premium&s=Access&price=$297&cta=Buy&campaign=test
```
- [ ] Price displayed correctly
- [ ] Form visible and functional

Sales Thank-You:
```
pages/sales-thankyou.html?name=Jane&email=jane@example.com&price=$297&campaign=test
```
- [ ] Personalized confirmation
- [ ] Access instructions visible

Webinar Page:
```
pages/webinar.html?h=Webinar&s=Learn&video=https://www.youtube.com/embed/dQw4w9WgXcQ&price=$197&campaign=test
```
- [ ] Video embeds correctly
- [ ] Price displayed
- [ ] Form functional

Course Page:
```
pages/course.html?h=Module%201&s=Lesson&video=https://youtu.be/abc123&score=75%&campaign=test
```
- [ ] Video embeds correctly
- [ ] Quiz visible
- [ ] Score threshold displayed

### Step 6: Mobile Testing

- [ ] Landing page responsive on mobile
- [ ] Sales page responsive on mobile
- [ ] Webinar page responsive on mobile
- [ ] Course page responsive on mobile
- [ ] Forms usable on mobile
- [ ] Buttons clickable on mobile

### Step 7: Browser Compatibility

- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Step 8: Performance

- [ ] Page load time < 2 seconds
- [ ] No console errors
- [ ] No console warnings
- [ ] Images load correctly
- [ ] CSS applies correctly

## Post-Deployment

- [ ] Share deployment URL with Brain system
- [ ] Provide example URLs to Brain system
- [ ] Document any custom configurations
- [ ] Set up analytics tracking (optional)
- [ ] Monitor campaign performance

## Example URLs for Brain System

### Landing Page:
```
https://your-domain.com/pages/landing.html?h=Unlock%20Your%20Potential&s=Join%20thousands%20succeeding&o=Free%2014-day%20trial&cta=Start%20Free%20Trial&campaign=facebook_nov
```

### Sales Page:
```
https://your-domain.com/pages/sales.html?h=Premium%20Masterclass&s=Everything%20you%20need&price=$297&cta=Enroll%20Now&campaign=email_list
```

### Webinar Page:
```
https://your-domain.com/pages/webinar.html?h=Exclusive%20Webinar&s=Learn%20insider%20secrets&video=https://www.youtube.com/embed/dQw4w9WgXcQ&price=$197&campaign=linkedin
```

### Course Page:
```
https://your-domain.com/pages/course.html?h=Module%201:%20Foundations&s=Complete%20the%20lesson&video=https://youtu.be/abc123&score=75%&campaign=course_001
```

## Troubleshooting

### Parameters Not Injecting
- [ ] Check browser console for errors
- [ ] Verify controller.js is loaded
- [ ] Verify parameter names are correct (h, s, o, cta, img, video, price, score, campaign)
- [ ] Clear browser cache
- [ ] Check URL encoding (spaces = %20)

### Styles Not Applying
- [ ] Verify style.css file exists
- [ ] Check CSS file path in HTML
- [ ] Verify MIME type is text/css
- [ ] Clear browser cache

### Videos Not Embedding
- [ ] Verify video URL format
- [ ] Check if video is public
- [ ] Try different video URL
- [ ] Check browser console for errors

### Forms Not Submitting
- [ ] Verify all required fields filled
- [ ] Check browser console for errors
- [ ] Verify thank-you page URL is correct
- [ ] Clear browser cache

## Support

For issues or questions, refer to:
- README.md – Complete documentation
- PROJECT_SUMMARY.md – Technical specifications
- index.html – Interactive template hub

---

**Deployment Status: READY** ✅
