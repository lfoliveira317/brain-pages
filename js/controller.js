/**
 * Brain Pages Controller
 * Handles URL parameter parsing and dynamic content injection
 * 
 * Parameters:
 * h       = headline
 * s       = subheadline
 * o       = offer text
 * cta     = call-to-action text
 * img     = hero image URL
 * video   = video embed URL
 * price   = price / payment text
 * score   = passing score text
 * type    = page type (landing, sales, webinar, course)
 * campaign = tracking label
 */

class BrainController {
  constructor() {
    this.params = this.parseParams();
    this.defaults = {
      h: 'Welcome to Our Offer',
      s: 'Discover what\'s possible',
      o: 'Limited time offer available',
      cta: 'Get Started Now',
      img: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400"%3E%3Crect fill="%23f0f0f0" width="800" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="24" text-anchor="middle" dy=".3em" fill="%23999"%3EHero Image%3C/text%3E%3C/svg%3E',
      video: '',
      price: '',
      score: '70%',
      type: 'landing',
      campaign: 'direct'
    };
  }

  /**
   * Parse URL parameters safely
   * Returns object with decoded parameters
   */
  parseParams() {
    const params = {};
    const urlParams = new URLSearchParams(window.location.search);
    
    const allowedParams = ['h', 's', 'o', 'cta', 'img', 'video', 'price', 'score', 'type', 'campaign'];
    
    allowedParams.forEach(param => {
      const value = urlParams.get(param);
      if (value) {
        params[param] = this.sanitizeParam(value);
      }
    });
    
    return params;
  }

  /**
   * Sanitize parameter values to prevent XSS
   * Allows safe HTML entities but escapes dangerous content
   */
  sanitizeParam(value) {
    const div = document.createElement('div');
    div.textContent = value;
    return div.innerHTML;
  }

  /**
   * Get parameter value with fallback to default
   */
  get(key) {
    return this.params[key] || this.defaults[key];
  }

  /**
   * Inject content into DOM elements
   * Looks for elements with data-inject attribute
   */
  injectContent() {
    const elements = document.querySelectorAll('[data-inject]');
    
    elements.forEach(el => {
      const key = el.getAttribute('data-inject');
      const value = this.get(key);
      
      if (key === 'img') {
        el.src = value;
        el.onerror = () => {
          el.src = this.defaults.img;
        };
      } else if (key === 'video') {
        if (value) {
          el.innerHTML = this.createVideoEmbed(value);
        }
      } else {
        el.textContent = value;
      }
    });
  }

  /**
   * Create safe video embed from URL
   * Supports YouTube, Vimeo, and direct embed URLs
   */
  createVideoEmbed(url) {
    let embedUrl = url;
    
    // Convert YouTube watch URL to embed URL
    if (url.includes('youtube.com/watch')) {
      const videoId = new URLSearchParams(new URL(url).search).get('v');
      if (videoId) {
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      }
    }
    
    // Convert YouTube short URL to embed URL
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1].split('?')[0];
      embedUrl = `https://www.youtube.com/embed/${videoId}`;
    }
    
    // Convert Vimeo URL to embed URL
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1].split('?')[0];
      embedUrl = `https://player.vimeo.com/video/${videoId}`;
    }
    
    return `<iframe width="100%" height="100%" src="${embedUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }

  /**
   * Get campaign tracking label
   */
  getCampaign() {
    return this.get('campaign');
  }

  /**
   * Log page view with campaign data (for analytics integration)
   */
  trackPageView() {
    const pageType = this.get('type');
    const campaign = this.getCampaign();
    
    // Log to console for debugging
    console.log(`[BrainPages] Page Type: ${pageType}, Campaign: ${campaign}`);
    
    // If GA or other analytics is loaded, track here
    if (typeof gtag !== 'undefined') {
      gtag('event', 'page_view', {
        page_type: pageType,
        campaign: campaign
      });
    }
  }

  /**
   * Initialize controller on page load
   */
  init() {
    this.injectContent();
    this.trackPageView();
  }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const controller = new BrainController();
    controller.init();
  });
} else {
  const controller = new BrainController();
  controller.init();
}
