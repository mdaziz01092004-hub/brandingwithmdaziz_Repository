import { create } from 'zustand';
import * as apis from '../services/api.js';

/**
 * Global Store Management
 * Centralized state management with Zustand
 */

// Services Store
export const useServicesStore = create((set) => ({
  services: [],
  loading: false,
  error: null,
  
  fetchServices: async () => {
    set({ loading: true });
    try {
      const response = await apis.servicesApi.getAll();
      set({ services: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Portfolio Store
export const usePortfolioStore = create((set) => ({
  portfolio: [],
  loading: false,
  error: null,
  
  fetchPortfolio: async (category) => {
    set({ loading: true });
    try {
      const response = await apis.portfolioApi.getAll(category);
      set({ portfolio: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Testimonials Store
export const useTestimonialsStore = create((set) => ({
  testimonials: [],
  loading: false,
  error: null,
  
  fetchTestimonials: async () => {
    set({ loading: true });
    try {
      const response = await apis.testimonialsApi.getAll();
      set({ testimonials: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Skills Store
export const useSkillsStore = create((set) => ({
  skills: [],
  loading: false,
  error: null,
  
  fetchSkills: async () => {
    set({ loading: true });
    try {
      const response = await apis.skillsApi.getAll();
      set({ skills: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Blog Store
export const useBlogStore = create((set) => ({
  posts: [],
  loading: false,
  error: null,
  
  fetchBlogPosts: async () => {
    set({ loading: true });
    try {
      const response = await apis.blogApi.getAll(true);
      set({ posts: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Courses Store
export const useCoursesStore = create((set) => ({
  courses: [],
  loading: false,
  error: null,
  
  fetchCourses: async () => {
    set({ loading: true });
    try {
      const response = await apis.coursesApi.getAll();
      set({ courses: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Live Classes Store
export const useLiveClassesStore = create((set) => ({
  liveClasses: [],
  loading: false,
  error: null,
  
  fetchLiveClasses: async () => {
    set({ loading: true });
    try {
      const response = await apis.liveClassesApi.getAll();
      set({ liveClasses: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

// Project Categories Store
export const useProjectCategoriesStore = create((set, get) => ({
  categories: [],
  loading: false,
  error: null,
  
  fetchCategories: async () => {
    set({ loading: true });
    try {
      const response = await apis.projectCategoriesApi.getAll();
      set({ categories: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
  
  createCategory: async (name) => {
    set({ loading: true });
    try {
      const response = await apis.projectCategoriesApi.create({ name });
      set({
        categories: [...get().categories, response.data.data].sort((a, b) => a.name.localeCompare(b.name)),
        error: null
      });
      return response.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  updateCategory: async (id, name) => {
    set({ loading: true });
    try {
      const response = await apis.projectCategoriesApi.update(id, { name });
      set({
        categories: get().categories.map(c => c.id === id ? response.data.data : c).sort((a, b) => a.name.localeCompare(b.name)),
        error: null
      });
      return response.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  deleteCategory: async (id) => {
    set({ loading: true });
    try {
      await apis.projectCategoriesApi.delete(id);
      set({
        categories: get().categories.filter(c => c.id !== id),
        error: null
      });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  }
}));

// Benefits Store
export const useBenefitsStore = create((set, get) => ({
  benefits: [],
  loading: false,
  error: null,
  
  fetchBenefits: async () => {
    set({ loading: true });
    try {
      const response = await apis.benefitsApi.getAll();
      set({ benefits: response.data.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
  
  createBenefit: async (title, description) => {
    set({ loading: true });
    try {
      const response = await apis.benefitsApi.create({ title, description });
      set({
        benefits: [...get().benefits, response.data.data],
        error: null
      });
      return response.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  updateBenefit: async (id, title, description) => {
    set({ loading: true });
    try {
      const response = await apis.benefitsApi.update(id, { title, description });
      set({
        benefits: get().benefits.map(b => b.id === id ? response.data.data : b),
        error: null
      });
      return response.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  deleteBenefit: async (id) => {
    set({ loading: true });
    try {
      await apis.benefitsApi.delete(id);
      set({
        benefits: get().benefits.filter(b => b.id !== id),
        error: null
      });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  }
}));

// UI Store
export const useUIStore = create((set) => ({
  isMobileMenuOpen: false,
  scrollY: 0,
  isLoading: false,
  logoText: 'MD Aziz',
  logoImage: null,
  logoSize: 32,
  headerPadding: 16,
  aboutHeading: 'Hi, I’m <span class="text-gradient">Md Aziz</span>',
  aboutDescription: 'I am a passionate <strong>Branding & Digital Solutions Specialist</strong> with expertise in marketing, web development, analytics, creative design, and business automation. I combine creativity with technology to create impactful digital experiences that help brands grow faster and smarter.',
  aboutSpecialties: [
    'Creative Branding',
    'Performance Marketing',
    'Website Development',
    'Automation Systems',
    'Data-Driven Strategy',
    'UI/UX Experience Design',
  ],
  heroVideo: '/hero-video.mp4',
  headerVideo: null,
  lmsVisible: false,
  liveClassesVisible: true,
  whyWorkTitle: 'Why Work With <span class="text-gradient">Md Aziz</span>',
  whyWorkSubtitle: 'Choose a partner who combines creative vision, technical skill, and business strategy to turn your ideas into a powerful brand presence.',
  socialInstagram: 'https://instagram.com/',
  socialFacebook: 'https://facebook.com/',
  socialLinkedIn: 'https://linkedin.com/',
  socialTwitter: 'https://twitter.com/',
  socialBehance: 'https://behance.net/',
  socialGithub: 'https://github.com/',
  servicesHeroVideo: '',
  servicesHeroBanner: '',
  portfolioHeroVideo: '',
  portfolioHeroBanner: '',
  lmsHeroVideo: '',
  lmsHeroBanner: '',
  blogHeroVideo: '',
  blogHeroBanner: '',
  contactHeroVideo: '',
  contactHeroBanner: '',
  
  // Dynamic Entrance Animation Control Settings
  animDuration: 0.6,
  animStagger: 0.1,
  animDelay: 0.2,
  animYOffset: 30,
  animXOffset: 0,
  animType: 'easeOut',
  animDirection: 'up',

  // Text/Element Animation Control Settings
  textAnimDuration: 0.5,
  textAnimDelay: 0.0,
  textAnimYOffset: 20,
  textAnimXOffset: 0,
  textAnimType: 'easeOut',
  textAnimDirection: 'up',

  // Day-wise Animation Settings
  profile_sunday: 'global',
  custom_duration_sunday: 0.6,
  custom_stagger_sunday: 0.1,
  custom_delay_sunday: 0.2,
  custom_yOffset_sunday: 30,
  custom_xOffset_sunday: 0,
  custom_type_sunday: 'easeOut',
  custom_direction_sunday: 'up',
  custom_text_duration_sunday: 0.5,
  custom_text_delay_sunday: 0.0,
  custom_text_yOffset_sunday: 20,
  custom_text_xOffset_sunday: 0,
  custom_text_type_sunday: 'easeOut',
  custom_text_direction_sunday: 'up',
  
  profile_monday: 'global',
  custom_duration_monday: 0.6,
  custom_stagger_monday: 0.1,
  custom_delay_monday: 0.2,
  custom_yOffset_monday: 30,
  custom_xOffset_monday: 0,
  custom_type_monday: 'easeOut',
  custom_direction_monday: 'up',
  custom_text_duration_monday: 0.5,
  custom_text_delay_monday: 0.0,
  custom_text_yOffset_monday: 20,
  custom_text_xOffset_monday: 0,
  custom_text_type_monday: 'easeOut',
  custom_text_direction_monday: 'up',
  
  profile_tuesday: 'global',
  custom_duration_tuesday: 0.6,
  custom_stagger_tuesday: 0.1,
  custom_delay_tuesday: 0.2,
  custom_yOffset_tuesday: 30,
  custom_xOffset_tuesday: 0,
  custom_type_tuesday: 'easeOut',
  custom_direction_tuesday: 'up',
  custom_text_duration_tuesday: 0.5,
  custom_text_delay_tuesday: 0.0,
  custom_text_yOffset_tuesday: 20,
  custom_text_xOffset_tuesday: 0,
  custom_text_type_tuesday: 'easeOut',
  custom_text_direction_tuesday: 'up',
  
  profile_wednesday: 'global',
  custom_duration_wednesday: 0.6,
  custom_stagger_wednesday: 0.1,
  custom_delay_wednesday: 0.2,
  custom_yOffset_wednesday: 30,
  custom_xOffset_wednesday: 0,
  custom_type_wednesday: 'easeOut',
  custom_direction_wednesday: 'up',
  custom_text_duration_wednesday: 0.5,
  custom_text_delay_wednesday: 0.0,
  custom_text_yOffset_wednesday: 20,
  custom_text_xOffset_wednesday: 0,
  custom_text_type_wednesday: 'easeOut',
  custom_text_direction_wednesday: 'up',
  
  profile_thursday: 'global',
  custom_duration_thursday: 0.6,
  custom_stagger_thursday: 0.1,
  custom_delay_thursday: 0.2,
  custom_yOffset_thursday: 30,
  custom_xOffset_thursday: 0,
  custom_type_thursday: 'easeOut',
  custom_direction_thursday: 'up',
  custom_text_duration_thursday: 0.5,
  custom_text_delay_thursday: 0.0,
  custom_text_yOffset_thursday: 20,
  custom_text_xOffset_thursday: 0,
  custom_text_type_thursday: 'easeOut',
  custom_text_direction_thursday: 'up',
  
  profile_friday: 'global',
  custom_duration_friday: 0.6,
  custom_stagger_friday: 0.1,
  custom_delay_friday: 0.2,
  custom_yOffset_friday: 30,
  custom_xOffset_friday: 0,
  custom_type_friday: 'easeOut',
  custom_direction_friday: 'up',
  custom_text_duration_friday: 0.5,
  custom_text_delay_friday: 0.0,
  custom_text_yOffset_friday: 20,
  custom_text_xOffset_friday: 0,
  custom_text_type_friday: 'easeOut',
  custom_text_direction_friday: 'up',
  
  profile_saturday: 'global',
  custom_duration_saturday: 0.6,
  custom_stagger_saturday: 0.1,
  custom_delay_saturday: 0.2,
  custom_yOffset_saturday: 30,
  custom_xOffset_saturday: 0,
  custom_type_saturday: 'easeOut',
  custom_direction_saturday: 'up',
  custom_text_duration_saturday: 0.5,
  custom_text_delay_saturday: 0.0,
  custom_text_yOffset_saturday: 20,
  custom_text_xOffset_saturday: 0,
  custom_text_type_saturday: 'easeOut',
  custom_text_direction_saturday: 'up',
  
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  setScrollY: (scrollY) => set({ scrollY }),
  setIsLoading: (isLoading) => set({ isLoading }),
  
  fetchLogoSettings: async () => {
    try {
      const txtRes = await apis.settingsApi.get('logoText');
      set({ logoText: txtRes.data?.data?.setting_value || 'MD Aziz' });
    } catch (err) {
      // Ignore 404 / non-configured settings
    }
    
    try {
      const imgRes = await apis.settingsApi.get('logoImage');
      set({ logoImage: imgRes.data?.data?.setting_value || null });
    } catch (err) {
      // Ignore 404 / non-configured settings
    }

    try {
      const sizeRes = await apis.settingsApi.get('logoSize');
      const sizeVal = parseInt(sizeRes.data?.data?.setting_value, 10);
      set({ logoSize: !isNaN(sizeVal) ? sizeVal : 32 });
    } catch (err) {
      // Ignore 404 / non-configured settings
    }

    try {
      const headerPaddingRes = await apis.settingsApi.get('headerPadding');
      const headerPaddingVal = parseInt(headerPaddingRes.data?.data?.setting_value, 10);
      set({ headerPadding: !isNaN(headerPaddingVal) ? headerPaddingVal : 16 });
    } catch (err) {
      // Ignore 404 / non-configured settings
    }

    try {
      const headingRes = await apis.settingsApi.get('aboutHeading');
      set({ aboutHeading: headingRes.data?.data?.setting_value || 'Hi, I’m <span class="text-gradient">Md Aziz</span>' });
    } catch (err) {
      // Ignore 404
    }

    try {
      const descRes = await apis.settingsApi.get('aboutDescription');
      set({ aboutDescription: descRes.data?.data?.setting_value || 'I am a passionate <strong>Branding & Digital Solutions Specialist</strong> with expertise in marketing, web development, analytics, creative design, and business automation. I combine creativity with technology to create impactful digital experiences that help brands grow faster and smarter.' });
    } catch (err) {
      // Ignore 404
    }

    try {
      const specRes = await apis.settingsApi.get('aboutSpecialties');
      const specVal = specRes.data?.data?.setting_value;
      if (specVal) {
        set({ aboutSpecialties: specVal.split(',').map(s => s.trim()).filter(Boolean) });
      } else {
        set({ aboutSpecialties: [
          'Creative Branding',
          'Performance Marketing',
          'Website Development',
          'Automation Systems',
          'Data-Driven Strategy',
          'UI/UX Experience Design',
        ]});
      }
    } catch (err) {
      // Ignore 404
    }

    try {
      const videoRes = await apis.settingsApi.get('heroVideo');
      set({ heroVideo: videoRes.data?.data?.setting_value || '/hero-video.mp4' });
    } catch (err) {
      // Ignore 404
    }

    try {
      const headerVideoRes = await apis.settingsApi.get('headerVideo');
      set({ headerVideo: headerVideoRes.data?.data?.setting_value || null });
    } catch (err) {
      // Ignore 404
    }

    try {
      const lmsRes = await apis.settingsApi.get('lmsVisible');
      set({ lmsVisible: lmsRes.data?.data?.setting_value === 'true' });
    } catch (err) {
      // Ignore 404
    }

    try {
      const liveClassesRes = await apis.settingsApi.get('liveClassesVisible');
      set({ liveClassesVisible: liveClassesRes.data?.data?.setting_value !== 'false' });
    } catch (err) {
      // Ignore 404
    }

    try {
      const titleRes = await apis.settingsApi.get('whyWorkTitle');
      set({ whyWorkTitle: titleRes.data?.data?.setting_value || 'Why Work With <span class="text-gradient">Md Aziz</span>' });
    } catch (err) {
      // Ignore 404
    }
    
    try {
      const subRes = await apis.settingsApi.get('whyWorkSubtitle');
      set({ whyWorkSubtitle: subRes.data?.data?.setting_value || 'Choose a partner who combines creative vision, technical skill, and business strategy to turn your ideas into a powerful brand presence.' });
    } catch (err) {
      // Ignore 404
    }

    try {
      const res = await apis.settingsApi.get('socialInstagram');
      set({ socialInstagram: res.data?.data?.setting_value || 'https://instagram.com/' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialFacebook');
      set({ socialFacebook: res.data?.data?.setting_value || 'https://facebook.com/' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialLinkedIn');
      set({ socialLinkedIn: res.data?.data?.setting_value || 'https://linkedin.com/' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialTwitter');
      set({ socialTwitter: res.data?.data?.setting_value || 'https://twitter.com/' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialBehance');
      set({ socialBehance: res.data?.data?.setting_value || 'https://behance.net/' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialGithub');
      set({ socialGithub: res.data?.data?.setting_value || 'https://github.com/' });
    } catch (err) {}

    const heroSettingsKeys = [
      'servicesHeroVideo', 'servicesHeroBanner',
      'portfolioHeroVideo', 'portfolioHeroBanner',
      'lmsHeroVideo', 'lmsHeroBanner',
      'blogHeroVideo', 'blogHeroBanner',
      'contactHeroVideo', 'contactHeroBanner'
    ];
    for (const key of heroSettingsKeys) {
      try {
        const res = await apis.settingsApi.get(key);
        set({ [key]: res.data?.data?.setting_value || '' });
      } catch (err) {
        // Ignore 404
      }
    }

    // Fetch Animation Control Settings
    try {
      const res = await apis.settingsApi.get('animDuration');
      const val = parseFloat(res.data?.data?.setting_value);
      set({ animDuration: !isNaN(val) ? val : 0.6 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animStagger');
      const val = parseFloat(res.data?.data?.setting_value);
      set({ animStagger: !isNaN(val) ? val : 0.1 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animDelay');
      const val = parseFloat(res.data?.data?.setting_value);
      set({ animDelay: !isNaN(val) ? val : 0.2 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animYOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      set({ animYOffset: !isNaN(val) ? val : 30 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animType');
      set({ animType: res.data?.data?.setting_value || 'easeOut' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animXOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      set({ animXOffset: !isNaN(val) ? val : 0 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animDirection');
      set({ animDirection: res.data?.data?.setting_value || 'up' });
    } catch (err) {}

    // Fetch Global Text/Element Animation Control Settings
    try {
      const res = await apis.settingsApi.get('textAnimDuration');
      const val = parseFloat(res.data?.data?.setting_value);
      set({ textAnimDuration: !isNaN(val) ? val : 0.5 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimDelay');
      const val = parseFloat(res.data?.data?.setting_value);
      set({ textAnimDelay: !isNaN(val) ? val : 0.0 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimYOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      set({ textAnimYOffset: !isNaN(val) ? val : 20 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimXOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      set({ textAnimXOffset: !isNaN(val) ? val : 0 });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimType');
      set({ textAnimType: res.data?.data?.setting_value || 'easeOut' });
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimDirection');
      set({ textAnimDirection: res.data?.data?.setting_value || 'up' });
    } catch (err) {}

    // Fetch Day-wise settings
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    for (const d of days) {
      try {
        const res = await apis.settingsApi.get(`profile_${d}`);
        set({ [`profile_${d}`]: res.data?.data?.setting_value || 'global' });
      } catch (err) {}
      
      const customKeys = ['duration', 'stagger', 'delay', 'yOffset', 'xOffset', 'type', 'direction'];
      for (const k of customKeys) {
        try {
          const res = await apis.settingsApi.get(`custom_${k}_${d}`);
          const rawVal = res.data?.data?.setting_value;
          if (rawVal !== undefined && rawVal !== null) {
            let parsed = rawVal;
            if (['duration', 'stagger', 'delay'].includes(k)) parsed = parseFloat(rawVal);
            else if (['yOffset', 'xOffset'].includes(k)) parsed = parseInt(rawVal, 10);
            set({ [`custom_${k}_${d}`]: parsed });
          }
        } catch (err) {}
      }

      const customTextKeys = ['duration', 'delay', 'yOffset', 'xOffset', 'type', 'direction'];
      for (const k of customTextKeys) {
        try {
          const res = await apis.settingsApi.get(`custom_text_${k}_${d}`);
          const rawVal = res.data?.data?.setting_value;
          if (rawVal !== undefined && rawVal !== null) {
            let parsed = rawVal;
            if (['duration', 'delay'].includes(k)) parsed = parseFloat(rawVal);
            else if (['yOffset', 'xOffset'].includes(k)) parsed = parseInt(rawVal, 10);
            set({ [`custom_text_${k}_${d}`]: parsed });
          }
        } catch (err) {}
      }
    }
  },
  
  setLogoText: (logoText) => set({ logoText }),
  setLogoImage: (logoImage) => set({ logoImage }),
  setLogoSize: (logoSize) => set({ logoSize }),
  setHeaderPadding: (headerPadding) => set({ headerPadding }),
  setAboutHeading: (aboutHeading) => set({ aboutHeading }),
  setAboutDescription: (aboutDescription) => set({ aboutDescription }),
  setAboutSpecialties: (aboutSpecialties) => set({ aboutSpecialties }),
  setHeroVideo: (heroVideo) => set({ heroVideo }),
  setHeaderVideo: (headerVideo) => set({ headerVideo }),
  setLmsVisible: (lmsVisible) => set({ lmsVisible }),
  setLiveClassesVisible: (liveClassesVisible) => set({ liveClassesVisible }),
  setWhyWorkTitle: (whyWorkTitle) => set({ whyWorkTitle }),
  setWhyWorkSubtitle: (whyWorkSubtitle) => set({ whyWorkSubtitle }),
  setSocialInstagram: (socialInstagram) => set({ socialInstagram }),
  setSocialFacebook: (socialFacebook) => set({ socialFacebook }),
  setSocialLinkedIn: (socialLinkedIn) => set({ socialLinkedIn }),
  setSocialTwitter: (socialTwitter) => set({ socialTwitter }),
  setSocialBehance: (socialBehance) => set({ socialBehance }),
  setSocialGithub: (socialGithub) => set({ socialGithub }),
  setServicesHeroVideo: (servicesHeroVideo) => set({ servicesHeroVideo }),
  setServicesHeroBanner: (servicesHeroBanner) => set({ servicesHeroBanner }),
  setPortfolioHeroVideo: (portfolioHeroVideo) => set({ portfolioHeroVideo }),
  setPortfolioHeroBanner: (portfolioHeroBanner) => set({ portfolioHeroBanner }),
  setLmsHeroVideo: (lmsHeroVideo) => set({ lmsHeroVideo }),
  setLmsHeroBanner: (lmsHeroBanner) => set({ lmsHeroBanner }),
  setBlogHeroVideo: (blogHeroVideo) => set({ blogHeroVideo }),
  setBlogHeroBanner: (blogHeroBanner) => set({ blogHeroBanner }),
  setContactHeroVideo: (contactHeroVideo) => set({ contactHeroVideo }),
  setContactHeroBanner: (contactHeroBanner) => set({ contactHeroBanner }),
  
  // Setters for animations
  setAnimDuration: (animDuration) => set({ animDuration }),
  setAnimStagger: (animStagger) => set({ animStagger }),
  setAnimDelay: (animDelay) => set({ animDelay }),
  setAnimYOffset: (animYOffset) => set({ animYOffset }),
  setAnimXOffset: (animXOffset) => set({ animXOffset }),
  setAnimType: (animType) => set({ animType }),
  setAnimDirection: (animDirection) => set({ animDirection }),
  setUISetting: (key, value) => set({ [key]: value }),
}));
