import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';
import { getYouTubeEmbedUrl } from '../utils/helpers';
import { usePortfolioStore, useUIStore, useCoursesStore, useLiveClassesStore, useProjectCategoriesStore, useBenefitsStore } from '../context/store';
import * as apis from '../services/api.js';

const initialForm = {
  title: '',
  description: '',
  image: '',
  category: '',
  link: '',
  client: '',
  technologies: '',
};

const AdminPortfolio = () => {
  const navigate = useNavigate();
  const { ref } = useInViewAnimation();
  const inView = true;

  // Redirect if not logged in
  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/');
  };

  const { portfolio, loading, error, fetchPortfolio } = usePortfolioStore();
  const { courses, loading: coursesLoading, fetchCourses } = useCoursesStore();
  const { liveClasses, loading: liveClassesLoading, fetchLiveClasses } = useLiveClassesStore();
  const [form, setForm] = useState(initialForm);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState('');
  const [logoTextSetting, setLogoTextSetting] = useState('MD Aziz');
  const [logoUrlSetting, setLogoUrlSetting] = useState('');
  const [logoSizeSetting, setLogoSizeSetting] = useState(32);
  const [headerPaddingSetting, setHeaderPaddingSetting] = useState(16);
  const [logoDragActive, setLogoDragActive] = useState(false);
  const [logoFileError, setLogoFileError] = useState('');
  const logoFileInputRef = React.useRef(null);
  const [headerVideoSetting, setHeaderVideoSetting] = useState('');
  const [headerVideoDragActive, setHeaderVideoDragActive] = useState(false);
  const [headerVideoFileError, setHeaderVideoFileError] = useState('');
  const headerVideoFileInputRef = React.useRef(null);
  const [lmsVisibleSetting, setLmsVisibleSetting] = useState(false);
  const [liveClassesVisibleSetting, setLiveClassesVisibleSetting] = useState(true);

  // LMS Course states
  const [courseMessage, setCourseMessage] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    category: 'General',
    level: 'Advanced',
    duration: '',
    gradient: 'from-amber-600 via-red-600 to-primary-700',
  });
  const [courseLessons, setCourseLessons] = useState([]);
  const [courseResources, setCourseResources] = useState([]);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonDuration, setLessonDuration] = useState('');
  const [resourceDragActive, setResourceDragActive] = useState(false);
  const [resourceFileError, setResourceFileError] = useState('');
  const resourceFileInputRef = React.useRef(null);
  const [aboutHeadingSetting, setAboutHeadingSetting] = useState('Hi, I’m <span class="text-gradient">Md Aziz</span>');
  const [aboutDescriptionSetting, setAboutDescriptionSetting] = useState('');
  const [aboutSpecialtiesSetting, setAboutSpecialtiesSetting] = useState('');
  const [aboutLoading, setAboutLoading] = useState(false);
  const [aboutMessage, setAboutMessage] = useState('');
  const [heroVideoSetting, setHeroVideoSetting] = useState('/hero-video.mp4');
  const [servicesHeroVideoSetting, setServicesHeroVideoSetting] = useState('');
  const [servicesHeroBannerSetting, setServicesHeroBannerSetting] = useState('');
  const [portfolioHeroVideoSetting, setPortfolioHeroVideoSetting] = useState('');
  const [portfolioHeroBannerSetting, setPortfolioHeroBannerSetting] = useState('');
  const [lmsHeroVideoSetting, setLmsHeroVideoSetting] = useState('');
  const [lmsHeroBannerSetting, setLmsHeroBannerSetting] = useState('');
  const [blogHeroVideoSetting, setBlogHeroVideoSetting] = useState('');
  const [blogHeroBannerSetting, setBlogHeroBannerSetting] = useState('');
  const [contactHeroVideoSetting, setContactHeroVideoSetting] = useState('');
  const [contactHeroBannerSetting, setContactHeroBannerSetting] = useState('');
  const [videoDragActive, setVideoDragActive] = useState(false);
  const [videoFileError, setVideoFileError] = useState('');
  const videoFileInputRef = React.useRef(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [blogLoading, setBlogLoading] = useState(false);
  const [blogMessage, setBlogMessage] = useState('');
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    category: '',
    excerpt: '',
    featured_image: '',
    content: '',
    author: '',
  });
  const [contacts, setContacts] = useState([]);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState('');

  // Admin access control states
  const [adminEmailsList, setAdminEmailsList] = useState([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [adminMessage, setAdminMessage] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);

  // Testimonial states
  const [testimonialsList, setTestimonialsList] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(false);
  const [testimonialsMessage, setTestimonialsMessage] = useState('');
  const [selectedTestimonialId, setSelectedTestimonialId] = useState(null);
  const [testimonialForm, setTestimonialForm] = useState({
    client_name: '',
    client_role: '',
    client_company: '',
    content: '',
    rating: 5,
    image: '',
  });

  // Services states
  const [servicesList, setServicesList] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [servicesMessage, setServicesMessage] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    icon: 'strategy',
    features: '',
    price: '',
    duration: '',
  });

  // Project Categories states
  const { categories, fetchCategories, createCategory, updateCategory, deleteCategory } = useProjectCategoriesStore();
  const [catName, setCatName] = useState('');
  const [selectedCatId, setSelectedCatId] = useState(null);
  const [catMessage, setCatMessage] = useState('');
  const [catSaving, setCatSaving] = useState(false);

  // Why Choose Section states
  const [whyWorkTitleSetting, setWhyWorkTitleSetting] = useState('');
  const [whyWorkSubtitleSetting, setWhyWorkSubtitleSetting] = useState('');

  // Social profile links settings states
  const [socialInstagramSetting, setSocialInstagramSetting] = useState('https://instagram.com/');
  const [socialFacebookSetting, setSocialFacebookSetting] = useState('https://facebook.com/');
  const [socialLinkedInSetting, setSocialLinkedInSetting] = useState('https://linkedin.com/');
  const [socialTwitterSetting, setSocialTwitterSetting] = useState('https://twitter.com/');
  const [socialBehanceSetting, setSocialBehanceSetting] = useState('https://behance.net/');
  const [socialGithubSetting, setSocialGithubSetting] = useState('https://github.com/');
  
  // Animation settings states
  const [animDurationSetting, setAnimDurationSetting] = useState(0.6);
  const [animStaggerSetting, setAnimStaggerSetting] = useState(0.1);
  const [animDelaySetting, setAnimDelaySetting] = useState(0.2);
  const [animYOffsetSetting, setAnimYOffsetSetting] = useState(30);
  const [animXOffsetSetting, setAnimXOffsetSetting] = useState(0);
  const [animTypeSetting, setAnimTypeSetting] = useState('easeOut');
  const [animDirectionSetting, setAnimDirectionSetting] = useState('up');
  
  // Text animation settings states
  const [textAnimDurationSetting, setTextAnimDurationSetting] = useState(0.5);
  const [textAnimDelaySetting, setTextAnimDelaySetting] = useState(0.0);
  const [textAnimYOffsetSetting, setTextAnimYOffsetSetting] = useState(20);
  const [textAnimXOffsetSetting, setTextAnimXOffsetSetting] = useState(0);
  const [textAnimTypeSetting, setTextAnimTypeSetting] = useState('easeOut');
  const [textAnimDirectionSetting, setTextAnimDirectionSetting] = useState('up');

  // Selected active day in day-wise scheduler UI
  const [schedulerSelectedDay, setSchedulerSelectedDay] = useState('sunday');

  // Day-wise animation scheduler settings state
  const [daySettings, setDaySettings] = useState({
    profile_sunday: 'global',
    profile_monday: 'global',
    profile_tuesday: 'global',
    profile_wednesday: 'global',
    profile_thursday: 'global',
    profile_friday: 'global',
    profile_saturday: 'global',
    
    // Container custom settings
    custom_duration_sunday: 0.6,
    custom_stagger_sunday: 0.1,
    custom_delay_sunday: 0.2,
    custom_yOffset_sunday: 30,
    custom_xOffset_sunday: 0,
    custom_type_sunday: 'easeOut',
    custom_direction_sunday: 'up',
    
    custom_duration_monday: 0.6,
    custom_stagger_monday: 0.1,
    custom_delay_monday: 0.2,
    custom_yOffset_monday: 30,
    custom_xOffset_monday: 0,
    custom_type_monday: 'easeOut',
    custom_direction_monday: 'up',

    custom_duration_tuesday: 0.6,
    custom_stagger_tuesday: 0.1,
    custom_delay_tuesday: 0.2,
    custom_yOffset_tuesday: 30,
    custom_xOffset_tuesday: 0,
    custom_type_tuesday: 'easeOut',
    custom_direction_tuesday: 'up',

    custom_duration_wednesday: 0.6,
    custom_stagger_wednesday: 0.1,
    custom_delay_wednesday: 0.2,
    custom_yOffset_wednesday: 30,
    custom_xOffset_wednesday: 0,
    custom_type_wednesday: 'easeOut',
    custom_direction_wednesday: 'up',

    custom_duration_thursday: 0.6,
    custom_stagger_thursday: 0.1,
    custom_delay_thursday: 0.2,
    custom_yOffset_thursday: 30,
    custom_xOffset_thursday: 0,
    custom_type_thursday: 'easeOut',
    custom_direction_thursday: 'up',

    custom_duration_friday: 0.6,
    custom_stagger_friday: 0.1,
    custom_delay_friday: 0.2,
    custom_yOffset_friday: 30,
    custom_xOffset_friday: 0,
    custom_type_friday: 'easeOut',
    custom_direction_friday: 'up',

    custom_duration_saturday: 0.6,
    custom_stagger_saturday: 0.1,
    custom_delay_saturday: 0.2,
    custom_yOffset_saturday: 30,
    custom_xOffset_saturday: 0,
    custom_type_saturday: 'easeOut',
    custom_direction_saturday: 'up',

    // Text custom settings
    custom_text_duration_sunday: 0.5,
    custom_text_delay_sunday: 0.0,
    custom_text_yOffset_sunday: 20,
    custom_text_xOffset_sunday: 0,
    custom_text_type_sunday: 'easeOut',
    custom_text_direction_sunday: 'up',

    custom_text_duration_monday: 0.5,
    custom_text_delay_monday: 0.0,
    custom_text_yOffset_monday: 20,
    custom_text_xOffset_monday: 0,
    custom_text_type_monday: 'easeOut',
    custom_text_direction_monday: 'up',

    custom_text_duration_tuesday: 0.5,
    custom_text_delay_tuesday: 0.0,
    custom_text_yOffset_tuesday: 20,
    custom_text_xOffset_tuesday: 0,
    custom_text_type_tuesday: 'easeOut',
    custom_text_direction_tuesday: 'up',

    custom_text_duration_wednesday: 0.5,
    custom_text_delay_wednesday: 0.0,
    custom_text_yOffset_wednesday: 20,
    custom_text_xOffset_wednesday: 0,
    custom_text_type_wednesday: 'easeOut',
    custom_text_direction_wednesday: 'up',

    custom_text_duration_thursday: 0.5,
    custom_text_delay_thursday: 0.0,
    custom_text_yOffset_thursday: 20,
    custom_text_xOffset_thursday: 0,
    custom_text_type_thursday: 'easeOut',
    custom_text_direction_thursday: 'up',

    custom_text_duration_friday: 0.5,
    custom_text_delay_friday: 0.0,
    custom_text_yOffset_friday: 20,
    custom_text_xOffset_friday: 0,
    custom_text_type_friday: 'easeOut',
    custom_text_direction_friday: 'up',

    custom_text_duration_saturday: 0.5,
    custom_text_delay_saturday: 0.0,
    custom_text_yOffset_saturday: 20,
    custom_text_xOffset_saturday: 0,
    custom_text_type_saturday: 'easeOut',
    custom_text_direction_saturday: 'up',
  });
  
  // Benefits states
  const { benefits, fetchBenefits, createBenefit, updateBenefit, deleteBenefit } = useBenefitsStore();
  const [benefitTitle, setBenefitTitle] = useState('');
  const [benefitDescription, setBenefitDescription] = useState('');
  const [selectedBenefitId, setSelectedBenefitId] = useState(null);
  const [benefitMessage, setBenefitMessage] = useState('');
  const [benefitSaving, setBenefitSaving] = useState(false);

  // Skills states
  const [skillsList, setSkillsList] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(false);
  const [skillsMessage, setSkillsMessage] = useState('');
  const [selectedSkillId, setSelectedSkillId] = useState(null);
  const [skillForm, setSkillForm] = useState({
    category: 'Marketing & Branding',
    name: '',
  });

  const hiddenFileInput = React.useRef(null);

  const unreadCount = contacts.filter((contact) => contact.read === false).length;

  const fetchContacts = async () => {
    setContactError('');
    setContactLoading(true);
    try {
      const response = await apis.contactApi.getAll();
      setContacts(response.data.data || []);
    } catch (err) {
      setContactError(err.response?.data?.message || err.message || 'Unable to load contact messages.');
    } finally {
      setContactLoading(false);
    }
  };

  const fetchBlogPosts = async () => {
    setBlogLoading(true);
    setBlogMessage('');
    try {
      const response = await apis.blogApi.getAll(true);
      setBlogPosts(response.data.data || []);
    } catch (err) {
      setBlogMessage(err.response?.data?.message || err.message || 'Unable to load blog posts.');
    } finally {
      setBlogLoading(false);
    }
  };

  const fetchAdminEmails = async () => {
    try {
      setAdminLoading(true);
      const response = await apis.settingsApi.get('adminEmails');
      const emailsStr = response.data?.data?.setting_value || 'mdaziz01092004@gmail.com';
      setAdminEmailsList(emailsStr.split(',').map(e => e.trim()).filter(Boolean));
    } catch (err) {
      console.error('Failed to load admin emails:', err);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    setAdminMessage('');
    if (!newAdminEmail.trim()) return;

    const email = newAdminEmail.trim().toLowerCase();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setAdminMessage('Please enter a valid email address.');
      return;
    }

    if (adminEmailsList.map(e => e.toLowerCase()).includes(email)) {
      setAdminMessage('This email is already an admin.');
      return;
    }

    const updatedList = [...adminEmailsList, email];
    
    try {
      setAdminLoading(true);
      await apis.settingsApi.update('adminEmails', updatedList.join(','));
      setAdminEmailsList(updatedList);
      setNewAdminEmail('');
      setAdminMessage('Admin authorized successfully.');
    } catch (err) {
      setAdminMessage(err.response?.data?.message || err.message || 'Failed to add admin.');
    } finally {
      setAdminLoading(false);
    }
  };

  const handleRemoveAdmin = async (emailToRemove) => {
    const defaultEmail = 'mdaziz01092004@gmail.com';
    if (emailToRemove.toLowerCase() === defaultEmail) {
      setAdminMessage('The primary admin email cannot be removed.');
      return;
    }

    const confirmed = window.confirm(`Remove ${emailToRemove} from administrators?`);
    if (!confirmed) return;

    setAdminMessage('');
    const updatedList = adminEmailsList.filter(e => e.toLowerCase() !== emailToRemove.toLowerCase());

    try {
      setAdminLoading(true);
      await apis.settingsApi.update('adminEmails', updatedList.join(','));
      setAdminEmailsList(updatedList);
      setAdminMessage('Admin removed successfully.');
    } catch (err) {
      setAdminMessage(err.response?.data?.message || err.message || 'Failed to remove admin.');
    } finally {
      setAdminLoading(false);
    }
  };

  const fetchTestimonials = async () => {
    setTestimonialsLoading(true);
    setTestimonialsMessage('');
    try {
      const response = await apis.testimonialsApi.getAll();
      setTestimonialsList(response.data.data || []);
    } catch (err) {
      setTestimonialsMessage(err.response?.data?.message || err.message || 'Unable to load testimonials.');
    } finally {
      setTestimonialsLoading(false);
    }
  };

  const handleTestimonialChange = (e) => {
    const { name, value } = e.target;
    setTestimonialForm((prev) => ({ ...prev, [name]: value }));
    setTestimonialsMessage('');
  };

  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    setTestimonialsMessage('');

    const { client_name, content, rating } = testimonialForm;
    if (!client_name.trim() || !content.trim()) {
      setTestimonialsMessage('Client name and content are required.');
      return;
    }

    try {
      setTestimonialsLoading(true);
      const payload = {
        clientName: client_name.trim(),
        clientRole: testimonialForm.client_role?.trim() || null,
        clientCompany: testimonialForm.client_company?.trim() || null,
        content: content.trim(),
        rating: parseInt(rating) || 5,
        image: testimonialForm.image?.trim() || 'https://via.placeholder.com/100x100?text=' + encodeURIComponent(client_name.charAt(0)),
        clientSocialLink: testimonialForm.client_social_link?.trim() || null,
      };

      if (selectedTestimonialId) {
        await apis.testimonialsApi.update(selectedTestimonialId, payload);
        setTestimonialsMessage('Testimonial updated successfully.');
      } else {
        await apis.testimonialsApi.create(payload);
        setTestimonialsMessage('Testimonial created successfully.');
      }

      await fetchTestimonials();
      resetTestimonialForm();
    } catch (err) {
      setTestimonialsMessage(err.response?.data?.message || err.message || 'Unable to save testimonial.');
    } finally {
      setTestimonialsLoading(false);
    }
  };

  const handleEditTestimonial = (testimonial) => {
    setSelectedTestimonialId(testimonial.id);
    setTestimonialForm({
      client_name: testimonial.client_name || '',
      client_role: testimonial.client_role || '',
      client_company: testimonial.client_company || '',
      content: testimonial.content || '',
      rating: testimonial.rating || 5,
      image: testimonial.image || '',
      client_social_link: testimonial.client_social_link || '',
    });
    setTestimonialsMessage('Editing testimonial. Save to update changes.');
  };

  const handleDeleteTestimonial = async (id) => {
    const confirmed = window.confirm('Delete this testimonial permanently?');
    if (!confirmed) return;

    try {
      setTestimonialsLoading(true);
      await apis.testimonialsApi.delete(id);
      setTestimonialsMessage('Testimonial deleted successfully.');
      await fetchTestimonials();
      if (selectedTestimonialId === id) resetTestimonialForm();
    } catch (err) {
      setTestimonialsMessage(err.response?.data?.message || err.message || 'Unable to delete testimonial.');
    } finally {
      setTestimonialsLoading(false);
    }
  };

  const resetTestimonialForm = () => {
    setSelectedTestimonialId(null);
    setTestimonialForm({
      client_name: '',
      client_role: '',
      client_company: '',
      content: '',
      rating: 5,
      image: '',
      client_social_link: '',
    });
    setTestimonialsMessage('');
  };

  const fetchServicesData = async () => {
    setServicesLoading(true);
    setServicesMessage('');
    try {
      const response = await apis.servicesApi.getAll();
      setServicesList(response.data.data || []);
    } catch (err) {
      setServicesMessage(err.response?.data?.message || err.message || 'Unable to load services.');
    } finally {
      setServicesLoading(false);
    }
  };

  const handleServiceChange = (e) => {
    const { name, value } = e.target;
    setServiceForm((prev) => ({ ...prev, [name]: value }));
    setServicesMessage('');
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setServicesMessage('');

    const { title, description, icon } = serviceForm;
    if (!title.trim() || !description.trim() || !icon.trim()) {
      setServicesMessage('Title, description, and icon are required.');
      return;
    }

    try {
      setServicesLoading(true);
      const payload = {
        title: title.trim(),
        description: description.trim(),
        icon: icon.trim(),
        features: serviceForm.features
          ? serviceForm.features.split(',').map((feat) => feat.trim()).filter(Boolean)
          : [],
        price: serviceForm.price ? parseFloat(serviceForm.price) : null,
        duration: serviceForm.duration?.trim() || null,
      };

      if (selectedServiceId) {
        await apis.servicesApi.update(selectedServiceId, payload);
        setServicesMessage('Service updated successfully.');
      } else {
        await apis.servicesApi.create(payload);
        setServicesMessage('Service created successfully.');
      }

      await fetchServicesData();
      resetServiceForm();
    } catch (err) {
      setServicesMessage(err.response?.data?.message || err.message || 'Unable to save service.');
    } finally {
      setServicesLoading(false);
    }
  };

  const handleEditService = (service) => {
    setSelectedServiceId(service.id);
    setServiceForm({
      title: service.title || '',
      description: service.description || '',
      icon: service.icon || 'strategy',
      features: Array.isArray(service.features) ? service.features.join(', ') : '',
      price: service.price || '',
      duration: service.duration || '',
    });
    setServicesMessage('Editing service. Save to update changes.');
  };

  const handleDeleteService = async (id) => {
    const confirmed = window.confirm('Delete this service permanently?');
    if (!confirmed) return;

    try {
      setServicesLoading(true);
      await apis.servicesApi.delete(id);
      setServicesMessage('Service deleted successfully.');
      await fetchServicesData();
      if (selectedServiceId === id) resetServiceForm();
    } catch (err) {
      setServicesMessage(err.response?.data?.message || err.message || 'Unable to delete service.');
    } finally {
      setServicesLoading(false);
    }
  };

  const resetServiceForm = () => {
    setSelectedServiceId(null);
    setServiceForm({
      title: '',
      description: '',
      icon: 'strategy',
      features: '',
      price: '',
      duration: '',
    });
    setServicesMessage('');
  };

  const fetchSkillsData = async () => {
    setSkillsLoading(true);
    setSkillsMessage('');
    try {
      const response = await apis.skillsApi.getAll();
      setSkillsList(response.data.data || []);
    } catch (err) {
      setSkillsMessage(err.response?.data?.message || err.message || 'Unable to load skills.');
    } finally {
      setSkillsLoading(false);
    }
  };

  const handleSkillChange = (e) => {
    const { name, value } = e.target;
    setSkillForm((prev) => ({ ...prev, [name]: value }));
    setSkillsMessage('');
  };

  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    setSkillsMessage('');

    const { category, name } = skillForm;
    if (!category.trim() || !name.trim()) {
      setSkillsMessage('Category and name are required.');
      return;
    }

    try {
      setSkillsLoading(true);
      const payload = {
        category: category.trim(),
        name: name.trim(),
      };

      if (selectedSkillId) {
        await apis.skillsApi.update(selectedSkillId, payload);
        setSkillsMessage('Skill updated successfully.');
      } else {
        await apis.skillsApi.create(payload);
        setSkillsMessage('Skill created successfully.');
      }

      await fetchSkillsData();
      resetSkillForm();
    } catch (err) {
      setSkillsMessage(err.response?.data?.message || err.message || 'Unable to save skill.');
    } finally {
      setSkillsLoading(false);
    }
  };

  const handleEditSkill = (skill) => {
    setSelectedSkillId(skill.id);
    setSkillForm({
      category: skill.category || 'Marketing & Branding',
      name: skill.name || '',
    });
    setSkillsMessage('Editing skill. Save to update changes.');
  };

  const handleDeleteSkill = async (id) => {
    const confirmed = window.confirm('Delete this skill permanently?');
    if (!confirmed) return;

    try {
      setSkillsLoading(true);
      await apis.skillsApi.delete(id);
      setSkillsMessage('Skill deleted successfully.');
      await fetchSkillsData();
      if (selectedSkillId === id) resetSkillForm();
    } catch (err) {
      setSkillsMessage(err.response?.data?.message || err.message || 'Unable to delete skill.');
    } finally {
      setSkillsLoading(false);
    }
  };

  const resetSkillForm = () => {
    setSelectedSkillId(null);
    setSkillForm({
      category: 'Marketing & Branding',
      name: '',
    });
    setSkillsMessage('');
  };

  const handleCourseChange = (e) => {
    const { name, value } = e.target;
    setCourseForm((prev) => ({ ...prev, [name]: value }));
    setCourseMessage('');
  };

  const handleAddLesson = (e) => {
    e.preventDefault();
    if (!lessonTitle.trim() || !lessonDuration.trim()) {
      setCourseMessage('Lesson title and duration are required.');
      return;
    }
    const newLesson = {
      id: 'lesson-' + Date.now(),
      title: lessonTitle.trim(),
      duration: lessonDuration.trim()
    };
    setCourseLessons((prev) => [...prev, newLesson]);
    setLessonTitle('');
    setLessonDuration('');
    setCourseMessage('');
  };

  const handleRemoveLesson = (lessonId) => {
    setCourseLessons((prev) => prev.filter(l => l.id !== lessonId));
  };

  const handleResourceUpload = async (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setResourceFileError('Resource file must be smaller than 5MB.');
      return;
    }
    try {
      setCourseMessage('Reading resource file...');
      const fileDataUrl = await readImageFile(file); // reuse file reader
      const newResource = {
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        fileData: fileDataUrl
      };
      setCourseResources((prev) => [...prev, newResource]);
      setResourceFileError('');
      setCourseMessage('');
    } catch (err) {
      setResourceFileError('Failed to read resource file.');
    }
  };

  const handleResourceDrop = async (event) => {
    event.preventDefault();
    setResourceDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      await handleResourceUpload(event.dataTransfer.files[0]);
    }
  };

  const handleResourceDragOver = (event) => {
    event.preventDefault();
    setResourceDragActive(true);
  };

  const handleResourceDragLeave = () => {
    setResourceDragActive(false);
  };

  const handleResourceFileInputChange = async (event) => {
    if (event.target.files && event.target.files[0]) {
      await handleResourceUpload(event.target.files[0]);
    }
  };

  const handleResourceBrowseClick = () => {
    resourceFileInputRef.current?.click();
  };

  const handleRemoveResource = (index) => {
    setCourseResources((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    setCourseMessage('');
    const { title, description } = courseForm;
    if (!title.trim() || !description.trim()) {
      setCourseMessage('Title and description are required.');
      return;
    }
    try {
      const payload = {
        ...courseForm,
        title: title.trim(),
        description: description.trim(),
        lessons: courseLessons,
        resources: courseResources
      };
      if (selectedCourseId) {
        await apis.coursesApi.update(selectedCourseId, payload);
        setCourseMessage('Course updated successfully.');
      } else {
        await apis.coursesApi.create(payload);
        setCourseMessage('Course created successfully.');
      }
      await fetchCourses();
      resetCourseForm();
    } catch (err) {
      setCourseMessage(err.response?.data?.message || err.message || 'Unable to save course.');
    }
  };

  const handleEditCourse = (course) => {
    setSelectedCourseId(course.id);
    setCourseForm({
      title: course.title || '',
      description: course.description || '',
      category: course.category || 'General',
      level: course.level || 'Advanced',
      duration: course.duration || '',
      gradient: course.gradient || 'from-amber-600 via-red-600 to-primary-700',
    });
    setCourseLessons(course.lessons || []);
    setCourseResources(course.resources || []);
    setCourseMessage('Editing course. Save to update changes.');
  };

  const handleDeleteCourse = async (id) => {
    const confirmed = window.confirm('Delete this course permanently?');
    if (!confirmed) return;
    try {
      await apis.coursesApi.delete(id);
      setCourseMessage('Course deleted successfully.');
      await fetchCourses();
      if (selectedCourseId === id) resetCourseForm();
    } catch (err) {
      setCourseMessage(err.response?.data?.message || err.message || 'Unable to delete course.');
    }
  };

  const resetCourseForm = () => {
    setSelectedCourseId(null);
    setCourseForm({
      title: '',
      description: '',
      category: 'General',
      level: 'Advanced',
      duration: '',
      gradient: 'from-amber-600 via-red-600 to-primary-700',
    });
    setCourseLessons([]);
    setCourseResources([]);
    setLessonTitle('');
    setLessonDuration('');
    setCourseMessage('');
  };

  const [liveClassMessage, setLiveClassMessage] = useState('');
  const [selectedLiveClassId, setSelectedLiveClassId] = useState(null);
  const [liveClassForm, setLiveClassForm] = useState({
    title: '',
    description: '',
    meeting_link: '',
    scheduled_date: '',
    scheduled_time_only: '',
    duration: '',
    status: 'upcoming'
  });

  const handleLiveClassChange = (e) => {
    const { name, value } = e.target;
    setLiveClassForm((prev) => ({ ...prev, [name]: value }));
    setLiveClassMessage('');
  };

  const handleLiveClassSubmit = async (e) => {
    e.preventDefault();
    setLiveClassMessage('');
    const { title, meeting_link, scheduled_date, scheduled_time_only } = liveClassForm;
    if (!title.trim() || !meeting_link.trim() || !scheduled_date || !scheduled_time_only) {
      setLiveClassMessage('Title, meeting link, date, and time are required.');
      return;
    }
    try {
      const scheduled_time = new Date(`${scheduled_date}T${scheduled_time_only}`).toISOString();
      const payload = {
        ...liveClassForm,
        title: title.trim(),
        meeting_link: meeting_link.trim(),
        scheduled_time,
      };
      delete payload.scheduled_date;
      delete payload.scheduled_time_only;

      if (selectedLiveClassId) {
        await apis.liveClassesApi.update(selectedLiveClassId, payload);
        setLiveClassMessage('Live class updated successfully.');
      } else {
        await apis.liveClassesApi.create(payload);
        setLiveClassMessage('Live class scheduled successfully.');
      }
      await fetchLiveClasses();
      resetLiveClassForm();
    } catch (err) {
      setLiveClassMessage(err.response?.data?.message || err.message || 'Unable to save live class.');
    }
  };

  const handleEditLiveClass = (liveClass) => {
    setSelectedLiveClassId(liveClass.id);
    let datePart = '';
    let timePart = '';
    if (liveClass.scheduled_time) {
      const date = new Date(liveClass.scheduled_time);
      const pad = (num) => String(num).padStart(2, '0');
      datePart = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
      timePart = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }
    setLiveClassForm({
      title: liveClass.title || '',
      description: liveClass.description || '',
      meeting_link: liveClass.meeting_link || '',
      scheduled_date: datePart,
      scheduled_time_only: timePart,
      duration: liveClass.duration || '',
      status: liveClass.status || 'upcoming'
    });
    setLiveClassMessage('Editing live class. Save to update changes.');
  };

  const handleDeleteLiveClass = async (id) => {
    const confirmed = window.confirm('Delete this live class permanently?');
    if (!confirmed) return;
    try {
      await apis.liveClassesApi.delete(id);
      setLiveClassMessage('Live class deleted successfully.');
      await fetchLiveClasses();
      if (selectedLiveClassId === id) resetLiveClassForm();
    } catch (err) {
      setLiveClassMessage(err.response?.data?.message || err.message || 'Unable to delete live class.');
    }
  };

  const resetLiveClassForm = () => {
    setSelectedLiveClassId(null);
    setLiveClassForm({
      title: '',
      description: '',
      meeting_link: '',
      scheduled_date: '',
      scheduled_time_only: '',
      duration: '',
      status: 'upcoming'
    });
    setLiveClassMessage('');
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!catName.trim()) {
      setCatMessage('Category name is required.');
      return;
    }
    setCatSaving(true);
    setCatMessage('');
    try {
      if (selectedCatId) {
        await updateCategory(selectedCatId, catName.trim());
        setCatMessage('Category updated successfully.');
      } else {
        await createCategory(catName.trim());
        setCatMessage('Category created successfully.');
      }
      resetCategoryForm();
    } catch (err) {
      setCatMessage(err.response?.data?.message || err.message || 'Error saving category.');
    } finally {
      setCatSaving(false);
    }
  };

  const handleEditCategory = (cat) => {
    setSelectedCatId(cat.id);
    setCatName(cat.name);
    setCatMessage('Editing category. Save to update.');
  };

  const handleDeleteCategory = async (id, name) => {
    const confirmed = window.confirm(`Delete the category "${name}"? Projects already using this category will retain their category label, but you won't be able to select it for new projects.`);
    if (!confirmed) return;
    setCatSaving(true);
    setCatMessage('');
    try {
      await deleteCategory(id);
      setCatMessage('Category deleted successfully.');
      if (selectedCatId === id) resetCategoryForm();
    } catch (err) {
      setCatMessage(err.response?.data?.message || err.message || 'Error deleting category.');
    } finally {
      setCatSaving(false);
    }
  };

  const resetCategoryForm = () => {
    setSelectedCatId(null);
    setCatName('');
  };

  const handleBenefitSubmit = async (e) => {
    e.preventDefault();
    if (!benefitTitle.trim() || !benefitDescription.trim()) {
      setBenefitMessage('Title and description are required.');
      return;
    }
    setBenefitSaving(true);
    setBenefitMessage('');
    try {
      if (selectedBenefitId) {
        await updateBenefit(selectedBenefitId, benefitTitle.trim(), benefitDescription.trim());
        setBenefitMessage('Benefit updated successfully.');
      } else {
        await createBenefit(benefitTitle.trim(), benefitDescription.trim());
        setBenefitMessage('Benefit created successfully.');
      }
      resetBenefitForm();
    } catch (err) {
      setBenefitMessage(err.response?.data?.message || err.message || 'Error saving benefit.');
    } finally {
      setBenefitSaving(false);
    }
  };

  const handleEditBenefit = (benefit) => {
    setSelectedBenefitId(benefit.id);
    setBenefitTitle(benefit.title);
    setBenefitDescription(benefit.description);
    setBenefitMessage('Editing benefit. Save to update.');
  };

  const handleDeleteBenefit = async (id, title) => {
    const confirmed = window.confirm(`Delete the benefit card "${title}" permanently?`);
    if (!confirmed) return;
    setBenefitSaving(true);
    setBenefitMessage('');
    try {
      await deleteBenefit(id);
      setBenefitMessage('Benefit deleted successfully.');
      if (selectedBenefitId === id) resetBenefitForm();
    } catch (err) {
      setBenefitMessage(err.response?.data?.message || err.message || 'Error deleting benefit.');
    } finally {
      setBenefitSaving(false);
    }
  };

  const resetBenefitForm = () => {
    setSelectedBenefitId(null);
    setBenefitTitle('');
    setBenefitDescription('');
  };

  useEffect(() => {
    fetchPortfolio();
    fetchContacts();
    fetchSocialSettings();
    fetchBlogPosts();
    fetchAdminEmails();
    fetchTestimonials();
    fetchServicesData();
    fetchSkillsData();
    fetchCourses();
    fetchLiveClasses();
    fetchCategories();
    fetchBenefits();
  }, [fetchPortfolio, fetchCourses, fetchLiveClasses, fetchCategories, fetchBenefits]);

  const fetchSocialSettings = async () => {
    setSettingsLoading(true);
    try {
      const instagramResponse = await apis.settingsApi.get('instagramPostUrl');
      setInstagramUrl(instagramResponse.data?.data?.setting_value || '');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Instagram setting.');
      }
    }

    try {
      const facebookResponse = await apis.settingsApi.get('facebookPageUrl');
      setFacebookUrl(facebookResponse.data?.data?.setting_value || '');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Facebook setting.');
      }
    }

    try {
      const logoTextResponse = await apis.settingsApi.get('logoText');
      setLogoTextSetting(logoTextResponse.data?.data?.setting_value || 'MD Aziz');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Logo Text setting.');
      }
    }

    try {
      const logoImageResponse = await apis.settingsApi.get('logoImage');
      setLogoUrlSetting(logoImageResponse.data?.data?.setting_value || '');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Logo Image setting.');
      }
    }

    try {
      const logoSizeResponse = await apis.settingsApi.get('logoSize');
      const sizeVal = parseInt(logoSizeResponse.data?.data?.setting_value, 10);
      setLogoSizeSetting(!isNaN(sizeVal) ? sizeVal : 32);
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Logo Size setting.');
      }
    }

    try {
      const headerPaddingResponse = await apis.settingsApi.get('headerPadding');
      const hpVal = parseInt(headerPaddingResponse.data?.data?.setting_value, 10);
      setHeaderPaddingSetting(!isNaN(hpVal) ? hpVal : 16);
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Header Padding setting.');
      }
    }

    try {
      const headingResponse = await apis.settingsApi.get('aboutHeading');
      setAboutHeadingSetting(headingResponse.data?.data?.setting_value || 'Hi, I’m <span class="text-gradient">Md Aziz</span>');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load About Heading setting.');
      }
    }

    try {
      const descResponse = await apis.settingsApi.get('aboutDescription');
      setAboutDescriptionSetting(descResponse.data?.data?.setting_value || 'I am a passionate <strong>Branding & Digital Solutions Specialist</strong> with expertise in marketing, web development, analytics, creative design, and business automation. I combine creativity with technology to create impactful digital experiences that help brands grow faster and smarter.');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load About Description setting.');
      }
    }

    try {
      const specResponse = await apis.settingsApi.get('aboutSpecialties');
      setAboutSpecialtiesSetting(specResponse.data?.data?.setting_value || 'Creative Branding, Performance Marketing, Website Development, Automation Systems, Data-Driven Strategy, UI/UX Experience Design');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load About Specialties setting.');
      }
    }

    try {
      const videoResponse = await apis.settingsApi.get('heroVideo');
      setHeroVideoSetting(videoResponse.data?.data?.setting_value || '/hero-video.mp4');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Hero Video setting.');
      }
    }

    const subPageHeroKeys = [
      { key: 'servicesHeroVideo', setter: setServicesHeroVideoSetting },
      { key: 'servicesHeroBanner', setter: setServicesHeroBannerSetting },
      { key: 'portfolioHeroVideo', setter: setPortfolioHeroVideoSetting },
      { key: 'portfolioHeroBanner', setter: setPortfolioHeroBannerSetting },
      { key: 'lmsHeroVideo', setter: setLmsHeroVideoSetting },
      { key: 'lmsHeroBanner', setter: setLmsHeroBannerSetting },
      { key: 'blogHeroVideo', setter: setBlogHeroVideoSetting },
      { key: 'blogHeroBanner', setter: setBlogHeroBannerSetting },
      { key: 'contactHeroVideo', setter: setContactHeroVideoSetting },
      { key: 'contactHeroBanner', setter: setContactHeroBannerSetting }
    ];
    for (const h of subPageHeroKeys) {
      try {
        const res = await apis.settingsApi.get(h.key);
        h.setter(res.data?.data?.setting_value || '');
      } catch (err) {
        // Ignore 404
      }
    }

    try {
      const headerVideoResponse = await apis.settingsApi.get('headerVideo');
      setHeaderVideoSetting(headerVideoResponse.data?.data?.setting_value || '');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Header Video setting.');
      }
    }

    try {
      const lmsResponse = await apis.settingsApi.get('lmsVisible');
      setLmsVisibleSetting(lmsResponse.data?.data?.setting_value === 'true');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load LMS setting.');
      }
    }

    try {
      const liveResponse = await apis.settingsApi.get('liveClassesVisible');
      setLiveClassesVisibleSetting(liveResponse.data?.data?.setting_value !== 'false');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Live Classes setting.');
      }
    }

    try {
      const whyTitleRes = await apis.settingsApi.get('whyWorkTitle');
      setWhyWorkTitleSetting(whyTitleRes.data?.data?.setting_value || 'Why Work With <span class="text-gradient">Md Aziz</span>');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Why Work Title setting.');
      }
    }

    try {
      const whySubRes = await apis.settingsApi.get('whyWorkSubtitle');
      setWhyWorkSubtitleSetting(whySubRes.data?.data?.setting_value || 'Choose a partner who combines creative vision, technical skill, and business strategy to turn your ideas into a powerful brand presence.');
    } catch (err) {
      if (err.response?.status !== 404) {
        setSettingsMessage(err.response?.data?.message || err.message || 'Unable to load Why Work Subtitle setting.');
      }
    }

    try {
      const res = await apis.settingsApi.get('socialInstagram');
      setSocialInstagramSetting(res.data?.data?.setting_value || 'https://instagram.com/');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialFacebook');
      setSocialFacebookSetting(res.data?.data?.setting_value || 'https://facebook.com/');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialLinkedIn');
      setSocialLinkedInSetting(res.data?.data?.setting_value || 'https://linkedin.com/');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialTwitter');
      setSocialTwitterSetting(res.data?.data?.setting_value || 'https://twitter.com/');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialBehance');
      setSocialBehanceSetting(res.data?.data?.setting_value || 'https://behance.net/');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('socialGithub');
      setSocialGithubSetting(res.data?.data?.setting_value || 'https://github.com/');
    } catch (err) {}
    
    try {
      const res = await apis.settingsApi.get('animDuration');
      const val = parseFloat(res.data?.data?.setting_value);
      setAnimDurationSetting(!isNaN(val) ? val : 0.6);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animStagger');
      const val = parseFloat(res.data?.data?.setting_value);
      setAnimStaggerSetting(!isNaN(val) ? val : 0.1);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animDelay');
      const val = parseFloat(res.data?.data?.setting_value);
      setAnimDelaySetting(!isNaN(val) ? val : 0.2);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animYOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      setAnimYOffsetSetting(!isNaN(val) ? val : 30);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animXOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      setAnimXOffsetSetting(!isNaN(val) ? val : 0);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animType');
      setAnimTypeSetting(res.data?.data?.setting_value || 'easeOut');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('animDirection');
      setAnimDirectionSetting(res.data?.data?.setting_value || 'up');
    } catch (err) {}

    // Fetch Text settings
    try {
      const res = await apis.settingsApi.get('textAnimDuration');
      const val = parseFloat(res.data?.data?.setting_value);
      setTextAnimDurationSetting(!isNaN(val) ? val : 0.5);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimDelay');
      const val = parseFloat(res.data?.data?.setting_value);
      setTextAnimDelaySetting(!isNaN(val) ? val : 0.0);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimYOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      setTextAnimYOffsetSetting(!isNaN(val) ? val : 20);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimXOffset');
      const val = parseInt(res.data?.data?.setting_value, 10);
      setTextAnimXOffsetSetting(!isNaN(val) ? val : 0);
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimType');
      setTextAnimTypeSetting(res.data?.data?.setting_value || 'easeOut');
    } catch (err) {}
    try {
      const res = await apis.settingsApi.get('textAnimDirection');
      setTextAnimDirectionSetting(res.data?.data?.setting_value || 'up');
    } catch (err) {}

    // Fetch Day-wise settings
    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const loadedDaySettings = {};
    for (const d of daysOfWeek) {
      try {
        const res = await apis.settingsApi.get(`profile_${d}`);
        loadedDaySettings[`profile_${d}`] = res.data?.data?.setting_value || 'global';
      } catch (err) {
        loadedDaySettings[`profile_${d}`] = 'global';
      }
      
      const containerKeys = ['duration', 'stagger', 'delay', 'yOffset', 'xOffset', 'type', 'direction'];
      const defaultVals = { duration: 0.6, stagger: 0.1, delay: 0.2, yOffset: 30, xOffset: 0, type: 'easeOut', direction: 'up' };
      for (const k of containerKeys) {
        try {
          const res = await apis.settingsApi.get(`custom_${k}_${d}`);
          const rawVal = res.data?.data?.setting_value;
          if (rawVal !== undefined && rawVal !== null) {
            let parsed = rawVal;
            if (['duration', 'stagger', 'delay'].includes(k)) parsed = parseFloat(rawVal);
            else if (['yOffset', 'xOffset'].includes(k)) parsed = parseInt(rawVal, 10);
            loadedDaySettings[`custom_${k}_${d}`] = parsed;
          } else {
            loadedDaySettings[`custom_${k}_${d}`] = defaultVals[k];
          }
        } catch (err) {
          loadedDaySettings[`custom_${k}_${d}`] = defaultVals[k];
        }
      }

      const textKeys = ['duration', 'delay', 'yOffset', 'xOffset', 'type', 'direction'];
      const textDefaultVals = { duration: 0.5, delay: 0.0, yOffset: 20, xOffset: 0, type: 'easeOut', direction: 'up' };
      for (const k of textKeys) {
        try {
          const res = await apis.settingsApi.get(`custom_text_${k}_${d}`);
          const rawVal = res.data?.data?.setting_value;
          if (rawVal !== undefined && rawVal !== null) {
            let parsed = rawVal;
            if (['duration', 'delay'].includes(k)) parsed = parseFloat(rawVal);
            else if (['yOffset', 'xOffset'].includes(k)) parsed = parseInt(rawVal, 10);
            loadedDaySettings[`custom_text_${k}_${d}`] = parsed;
          } else {
            loadedDaySettings[`custom_text_${k}_${d}`] = textDefaultVals[k];
          }
        } catch (err) {
          loadedDaySettings[`custom_text_${k}_${d}`] = textDefaultVals[k];
        }
      }
    }
    setDaySettings(prev => ({ ...prev, ...loadedDaySettings }));
    
    setSettingsLoading(false);
  };

  const handleInstagramChange = (e) => {
    setInstagramUrl(e.target.value);
    setSettingsMessage('');
  };

  const handleFacebookChange = (e) => {
    setFacebookUrl(e.target.value);
    setSettingsMessage('');
  };

  const handleSocialSettingsSave = async (e) => {
    e.preventDefault();
    setSettingsMessage('');

    try {
      setSettingsLoading(true);
      await apis.settingsApi.update('instagramPostUrl', instagramUrl.trim());
      await apis.settingsApi.update('facebookPageUrl', facebookUrl.trim());
      await apis.settingsApi.update('logoText', logoTextSetting.trim() || 'MD Aziz');
      await apis.settingsApi.update('logoImage', logoUrlSetting || '');
      await apis.settingsApi.update('logoSize', logoSizeSetting.toString());
      await apis.settingsApi.update('headerPadding', headerPaddingSetting.toString());
      await apis.settingsApi.update('headerVideo', headerVideoSetting || '');
      await apis.settingsApi.update('lmsVisible', lmsVisibleSetting ? 'true' : 'false');
      await apis.settingsApi.update('liveClassesVisible', liveClassesVisibleSetting ? 'true' : 'false');
      await apis.settingsApi.update('whyWorkTitle', whyWorkTitleSetting.trim());
      await apis.settingsApi.update('whyWorkSubtitle', whyWorkSubtitleSetting.trim());
      await apis.settingsApi.update('socialInstagram', socialInstagramSetting.trim());
      await apis.settingsApi.update('socialFacebook', socialFacebookSetting.trim());
      await apis.settingsApi.update('socialLinkedIn', socialLinkedInSetting.trim());
      await apis.settingsApi.update('socialTwitter', socialTwitterSetting.trim());
      await apis.settingsApi.update('socialBehance', socialBehanceSetting.trim());
      await apis.settingsApi.update('socialGithub', socialGithubSetting.trim());
      await apis.settingsApi.update('animDuration', animDurationSetting.toString());
      await apis.settingsApi.update('animStagger', animStaggerSetting.toString());
      await apis.settingsApi.update('animDelay', animDelaySetting.toString());
      await apis.settingsApi.update('animYOffset', animYOffsetSetting.toString());
      await apis.settingsApi.update('animXOffset', animXOffsetSetting.toString());
      await apis.settingsApi.update('animType', animTypeSetting);
      await apis.settingsApi.update('animDirection', animDirectionSetting);

      // Save Global Text Settings
      await apis.settingsApi.update('textAnimDuration', textAnimDurationSetting.toString());
      await apis.settingsApi.update('textAnimDelay', textAnimDelaySetting.toString());
      await apis.settingsApi.update('textAnimYOffset', textAnimYOffsetSetting.toString());
      await apis.settingsApi.update('textAnimXOffset', textAnimXOffsetSetting.toString());
      await apis.settingsApi.update('textAnimType', textAnimTypeSetting);
      await apis.settingsApi.update('textAnimDirection', textAnimDirectionSetting);

      // Save Day-wise settings
      const daysOfWeekList = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      for (const d of daysOfWeekList) {
        await apis.settingsApi.update(`profile_${d}`, daySettings[`profile_${d}`] || 'global');
        
        const containerKeys = ['duration', 'stagger', 'delay', 'yOffset', 'xOffset', 'type', 'direction'];
        for (const k of containerKeys) {
          const val = daySettings[`custom_${k}_${d}`];
          if (val !== undefined) {
            await apis.settingsApi.update(`custom_${k}_${d}`, val.toString());
          }
        }

        const textKeys = ['duration', 'delay', 'yOffset', 'xOffset', 'type', 'direction'];
        for (const k of textKeys) {
          const val = daySettings[`custom_text_${k}_${d}`];
          if (val !== undefined) {
            await apis.settingsApi.update(`custom_text_${k}_${d}`, val.toString());
          }
        }
      }
      
      // Update global UI store dynamically
      await useUIStore.getState().fetchLogoSettings();
      
      setSettingsMessage('Settings saved successfully.');
    } catch (err) {
      setSettingsMessage(err.response?.data?.message || err.message || 'Unable to save settings.');
    } finally {
      setSettingsLoading(false);
    }
  };

  const handleAboutSettingsSave = async (e) => {
    e.preventDefault();
    setAboutMessage('');

    try {
      setAboutLoading(true);
      await apis.settingsApi.update('aboutHeading', aboutHeadingSetting.trim());
      await apis.settingsApi.update('aboutDescription', aboutDescriptionSetting.trim());
      await apis.settingsApi.update('aboutSpecialties', aboutSpecialtiesSetting.trim());
      await apis.settingsApi.update('heroVideo', heroVideoSetting);
      await apis.settingsApi.update('servicesHeroVideo', servicesHeroVideoSetting.trim());
      await apis.settingsApi.update('servicesHeroBanner', servicesHeroBannerSetting.trim());
      await apis.settingsApi.update('portfolioHeroVideo', portfolioHeroVideoSetting.trim());
      await apis.settingsApi.update('portfolioHeroBanner', portfolioHeroBannerSetting.trim());
      await apis.settingsApi.update('lmsHeroVideo', lmsHeroVideoSetting.trim());
      await apis.settingsApi.update('lmsHeroBanner', lmsHeroBannerSetting.trim());
      await apis.settingsApi.update('blogHeroVideo', blogHeroVideoSetting.trim());
      await apis.settingsApi.update('blogHeroBanner', blogHeroBannerSetting.trim());
      await apis.settingsApi.update('contactHeroVideo', contactHeroVideoSetting.trim());
      await apis.settingsApi.update('contactHeroBanner', contactHeroBannerSetting.trim());
      
      // Update global UI store dynamically
      await useUIStore.getState().fetchLogoSettings();
      
      setAboutMessage('Profile & Hero settings saved successfully.');
    } catch (err) {
      setAboutMessage(err.response?.data?.message || err.message || 'Unable to save profile & hero settings.');
    } finally {
      setAboutLoading(false);
    }
  };

  const resetForm = () => {
    setSelectedId(null);
    setForm(initialForm);
    setMessage('');
  };

  const resetBlogForm = () => {
    setSelectedBlogId(null);
    setBlogForm({
      title: '',
      slug: '',
      category: '',
      excerpt: '',
      featured_image: '',
      content: '',
      author: '',
    });
    setBlogMessage('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlogChange = (e) => {
    const { name, value } = e.target;
    setBlogForm((prev) => ({ ...prev, [name]: value }));
    setBlogMessage('');
  };

  const readImageFile = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFileError('Please upload a valid image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFileError('Image must be smaller than 5MB.');
      return;
    }

    try {
      const imageDataUrl = await readImageFile(file);
      setForm((prev) => ({ ...prev, image: imageDataUrl }));
      setFileError('');
      setMessage('');
    } catch (err) {
      setFileError('Unable to read selected image.');
    }
  };

  const handleDrop = async (event) => {
    event.preventDefault();
    setDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      await handleFileUpload(event.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleFileInputChange = async (event) => {
    if (event.target.files && event.target.files[0]) {
      await handleFileUpload(event.target.files[0]);
    }
  };

  const handleBrowseClick = () => {
    hiddenFileInput.current?.click();
  };

  const handleLogoFileUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setLogoFileError('Please upload a valid image file.');
      return;
    }

    try {
      const imageDataUrl = await readImageFile(file);
      setLogoUrlSetting(imageDataUrl);
      setLogoFileError('');
      setSettingsMessage('');
    } catch (err) {
      setLogoFileError('Unable to read selected logo image.');
    }
  };

  const handleLogoDrop = async (event) => {
    event.preventDefault();
    setLogoDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      await handleLogoFileUpload(event.dataTransfer.files[0]);
    }
  };

  const handleLogoDragOver = (event) => {
    event.preventDefault();
    setLogoDragActive(true);
  };

  const handleLogoDragLeave = () => {
    setLogoDragActive(false);
  };

  const handleLogoFileInputChange = async (event) => {
    if (event.target.files && event.target.files[0]) {
      await handleLogoFileUpload(event.target.files[0]);
    }
  };

  const handleLogoBrowseClick = () => {
    logoFileInputRef.current?.click();
  };

  const handleRemoveLogoImage = () => {
    setLogoUrlSetting('');
    setLogoFileError('');
    setSettingsMessage('');
  };

  const handleVideoFileUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setVideoFileError('Please upload a valid video file (e.g. MP4, WebM).');
      return;
    }

    try {
      const videoDataUrl = await readImageFile(file);
      setHeroVideoSetting(videoDataUrl);
      setVideoFileError('');
      setAboutMessage('');
    } catch (err) {
      setVideoFileError('Unable to read selected video.');
    }
  };

  const handleVideoDrop = async (event) => {
    event.preventDefault();
    setVideoDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      await handleVideoFileUpload(event.dataTransfer.files[0]);
    }
  };

  const handleVideoDragOver = (event) => {
    event.preventDefault();
    setVideoDragActive(true);
  };

  const handleVideoDragLeave = () => {
    setVideoDragActive(false);
  };

  const handleVideoFileInputChange = async (event) => {
    if (event.target.files && event.target.files[0]) {
      await handleVideoFileUpload(event.target.files[0]);
    }
  };

  const handleVideoBrowseClick = () => {
    videoFileInputRef.current?.click();
  };

  const handleSubPageVideoUpload = async (file, setter) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      alert('Please upload a valid video file (e.g. MP4, WebM).');
      return;
    }
    if (file.size > 75 * 1024 * 1024) {
      alert('Video must be smaller than 75MB.');
      return;
    }
    try {
      const videoDataUrl = await readImageFile(file);
      setter(videoDataUrl);
    } catch (err) {
      alert('Unable to read selected video.');
    }
  };

  const handleRemoveHeroVideo = () => {
    setHeroVideoSetting('/hero-video.mp4');
    setVideoFileError('');
    setAboutMessage('');
  };

  const handleHeaderVideoFileUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setHeaderVideoFileError('Please upload a valid video file (e.g. MP4, WebM).');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setHeaderVideoFileError('Header video must be smaller than 2MB.');
      return;
    }

    try {
      const videoDataUrl = await readImageFile(file);
      setHeaderVideoSetting(videoDataUrl);
      setHeaderVideoFileError('');
      setSettingsMessage('');
    } catch (err) {
      setHeaderVideoFileError('Unable to read selected video.');
    }
  };

  const handleHeaderVideoDrop = async (event) => {
    event.preventDefault();
    setHeaderVideoDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      await handleHeaderVideoFileUpload(event.dataTransfer.files[0]);
    }
  };

  const handleHeaderVideoDragOver = (event) => {
    event.preventDefault();
    setHeaderVideoDragActive(true);
  };

  const handleHeaderVideoDragLeave = () => {
    setHeaderVideoDragActive(false);
  };

  const handleHeaderVideoFileInputChange = async (event) => {
    if (event.target.files && event.target.files[0]) {
      await handleHeaderVideoFileUpload(event.target.files[0]);
    }
  };

  const handleHeaderVideoBrowseClick = () => {
    headerVideoFileInputRef.current?.click();
  };

  const handleRemoveHeaderVideo = () => {
    setHeaderVideoSetting('');
    setHeaderVideoFileError('');
    setSettingsMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!form.title || !form.description || !form.image) {
      setMessage('Title, description, and image are required.');
      return;
    }

    const payload = {
      ...form,
      category: form.category || null,
      link: form.link || null,
      client: form.client || null,
      technologies: form.technologies
        ? form.technologies.split(',').map((tech) => tech.trim()).filter(Boolean)
        : null,
    };

    try {
      setSaving(true);
      if (selectedId) {
        await apis.portfolioApi.update(selectedId, payload);
        setMessage('Project updated successfully.');
      } else {
        await apis.portfolioApi.create(payload);
        setMessage('Project uploaded successfully.');
      }
      await fetchPortfolio();
      resetForm();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project) => {
    setSelectedId(project.id);
    setForm({
      title: project.title || '',
      description: project.description || '',
      image: project.image || '',
      category: project.category || '',
      link: project.link || '',
      client: project.client || '',
      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(', ')
        : project.technologies || '',
    });
    setMessage('Editing project. Save to update changes.');
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this project permanently?');
    if (!confirmed) return;

    try {
      setSaving(true);
      await apis.portfolioApi.delete(id);
      setMessage('Project deleted successfully.');
      await fetchPortfolio();
      if (selectedId === id) resetForm();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'Unable to delete project.');
    } finally {
      setSaving(false);
    }
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    setBlogMessage('');

    const { title, slug, excerpt, content } = blogForm;
    if (!title.trim() || !slug.trim() || !excerpt.trim() || !content.trim()) {
      setBlogMessage('Title, slug, excerpt, and content are required.');
      return;
    }

    try {
      setBlogLoading(true);
      const payload = {
        ...blogForm,
        category: blogForm.category || 'General',
      };

      if (selectedBlogId) {
        await apis.blogApi.update(selectedBlogId, payload);
        setBlogMessage('Blog post updated successfully.');
      } else {
        await apis.blogApi.create(payload);
        setBlogMessage('Blog post created successfully.');
      }

      await fetchBlogPosts();
      resetBlogForm();
    } catch (err) {
      setBlogMessage(err.response?.data?.message || err.message || 'Unable to save blog post.');
    } finally {
      setBlogLoading(false);
    }
  };

  const handleEditBlog = (post) => {
    setSelectedBlogId(post.id);
    setBlogForm({
      title: post.title || '',
      slug: post.slug || '',
      category: post.category || '',
      excerpt: post.excerpt || '',
      featured_image: post.featured_image || '',
      content: post.content || '',
      author: post.author || '',
    });
    setBlogMessage('Editing blog post. Save to update changes.');
  };

  const handleDeleteBlog = async (id) => {
    const confirmed = window.confirm('Delete this blog post permanently?');
    if (!confirmed) return;

    try {
      setBlogLoading(true);
      await apis.blogApi.delete(id);
      setBlogMessage('Blog post deleted successfully.');
      await fetchBlogPosts();
      if (selectedBlogId === id) resetBlogForm();
    } catch (err) {
      setBlogMessage(err.response?.data?.message || err.message || 'Unable to delete blog post.');
    } finally {
      setBlogLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Projects | MD Aziz</title>
        <meta name="description" content="Admin panel to upload and manage featured portfolio projects." />
      </Helmet>

      <section ref={ref} className="pt-32 pb-16 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-center"
          >
            <motion.h1 variants={itemVariants} className="section-title">
              Featured <span className="text-gradient">Projects</span> Admin
            </motion.h1>
            <motion.p variants={itemVariants} className="section-subtitle">
              Upload, edit, and manage your portfolio projects dynamically.
            </motion.p>
            <motion.div variants={itemVariants} className="mt-6 flex justify-center">
              <button
                onClick={handleLogout}
                className="btn-outline px-6 py-2.5 rounded-full border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-accent-500 font-semibold transition-all"
              >
                Log Out Admin Session
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-[#070707]">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="space-y-8">
              <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
                <h2 className="text-2xl font-bold text-accent-500 mb-4">{selectedId ? 'Re-edit Project' : 'Upload Project'}</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block text-sm font-semibold text-accent-500">
                      Title
                      <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-semibold text-accent-500">
                    Description
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows="4"
                      className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      required
                    />
                  </label>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block text-sm font-semibold text-accent-500">
                      Featured Image URL / Upload
                      <input
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        placeholder="Paste an image URL or drop a file below"
                        required
                      />
                    </label>
                    <label className="block text-sm font-semibold text-accent-500">
                      Category
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div
                    className={`rounded-3xl border-2 p-6 text-center transition-all ${
                      dragActive ? 'border-green-500 bg-green-500/10' : 'border-red-700 bg-black/70'
                    }`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={handleBrowseClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleBrowseClick(); }}
                  >
                    <p className="text-accent-500 mb-3 font-semibold">Drag & drop an image here</p>
                    <p className="text-sm text-accent-500/70">or click to browse your files</p>
                    <input
                      ref={hiddenFileInput}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileInputChange}
                    />
                  </div>

                  {fileError && (
                    <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-red-400">
                      {fileError}
                    </div>
                  )}

                  <div className="grid gap-4 md:grid-cols-3">
                    <label className="block text-sm font-semibold text-accent-500">
                      Client
                      <input
                        name="client"
                        value={form.client}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-accent-500">
                      Project Link
                      <input
                        name="link"
                        value={form.link}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        placeholder="https://example.com"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-accent-500">
                      Technologies
                      <input
                        name="technologies"
                        value={form.technologies}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        placeholder="React, Node.js, PostgreSQL"
                      />
                    </label>
                  </div>

                  {form.image && (
                    <div className="rounded-3xl border border-red-500/20 bg-black/70 p-4">
                      <p className="text-sm text-accent-500 mb-3">Image preview</p>
                      <img
                        src={form.image}
                        alt="Project preview"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/600x400?text=Invalid+Image+URL';
                        }}
                        className="w-full rounded-2xl object-cover border border-red-700"
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary w-full sm:w-auto"
                    >
                      {selectedId ? 'Update Project' : 'Upload Project'}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn-outline w-full sm:w-auto"
                    >
                      Reset
                    </button>
                  </div>

                  {message && (
                    <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                      {message}
                    </div>
                  )}
                </form>
              </div>

              {/* Manage Project Categories Card */}
              <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
                <h2 className="text-2xl font-bold text-accent-500 mb-4">
                  {selectedCatId ? 'Edit Project Category' : 'Manage Project Categories'}
                </h2>
                <form onSubmit={handleCategorySubmit} className="space-y-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                    <label className="block flex-1 text-sm font-semibold text-accent-500">
                      Category Name
                      <input
                        type="text"
                        value={catName}
                        onChange={(e) => setCatName(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        placeholder="e.g. Web Development"
                        required
                        disabled={catSaving}
                      />
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={catSaving}
                        className="btn-outline px-6 py-3 rounded-xl border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-accent-500 font-semibold transition-all disabled:opacity-50"
                      >
                        {selectedCatId ? 'Update' : 'Add Category'}
                      </button>
                      {selectedCatId && (
                        <button
                          type="button"
                          onClick={resetCategoryForm}
                          disabled={catSaving}
                          className="btn-ghost px-6 py-3 rounded-xl text-accent-500 font-semibold transition-all disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>

                  {catMessage && (
                    <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                      {catMessage}
                    </div>
                  )}
                </form>

                <div className="mt-6 border-t border-red-500/10 pt-6">
                  <h3 className="text-lg font-semibold text-accent-500 mb-4">Existing Categories</h3>
                  {categories.length === 0 ? (
                    <p className="text-sm text-accent-500/60">No categories created yet.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <div
                          key={cat.id}
                          className="flex items-center gap-2 rounded-full border border-red-500/20 bg-black/40 px-4 py-2 text-sm text-accent-500"
                        >
                          <span>{cat.name}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditCategory(cat)}
                              disabled={catSaving}
                              className="text-xs text-blue-400 hover:text-blue-300 ml-1 transition-all"
                              title="Edit Category"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(cat.id, cat.name)}
                              disabled={catSaving}
                              className="text-xs text-red-400 hover:text-red-300 transition-all font-bold"
                              title="Delete Category"
                            >
                              &times;
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="space-y-6">
              <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
                <div className="flex items-center justify-between mb-6 gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-accent-500">Project Library</h2>
                    <p className="text-sm text-emerald-300 mt-1">Manage all uploaded featured projects in one place.</p>
                  </div>
                  <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                    {loading ? 'Refreshing…' : `${portfolio.length} projects`}
                  </span>
                </div>

                {error && <p className="text-red-400">{error}</p>}

                {portfolio.length === 0 ? (
                  <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6 text-accent-500">
                    No featured projects uploaded yet.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {portfolio.map((project) => (
                      <div key={project.id} className="rounded-3xl border border-red-500/20 bg-black/70 p-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-lg font-semibold text-accent-500">{project.title}</p>
                            <p className="text-sm text-emerald-300">{project.category || 'Uncategorized'}</p>
                          </div>
                          <div className="flex gap-3">
                            <button
                              onClick={() => handleEdit(project)}
                              className="btn-outline px-4 py-2"
                            >
                              Re-edit
                            </button>
                            <button
                              onClick={() => handleDelete(project.id)}
                              className="btn-ghost px-4 py-2"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        {project.client && (
                          <p className="mt-2 text-sm text-accent-500">Client: {project.client}</p>
                        )}
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-block text-sm text-red-400 hover:text-red-300"
                          >
                            View project link
                          </a>
                        )}
                        <p className="mt-3 text-sm text-accent-500 line-clamp-2">{project.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex items-center justify-between mb-6 gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Blog Management</h2>
                  <p className="text-sm text-emerald-300 mt-1">Add, edit and remove blog posts shown on the blog page.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {blogLoading ? 'Loading…' : `${blogPosts.length} posts`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">{selectedBlogId ? 'Edit Blog Post' : 'New Blog Post'}</h3>
                  <form onSubmit={handleBlogSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Title
                        <input
                          name="title"
                          value={blogForm.title}
                          onChange={handleBlogChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Slug
                        <input
                          name="slug"
                          value={blogForm.slug}
                          onChange={handleBlogChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          placeholder="future-of-digital-marketing-2024"
                          required
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Category
                        <input
                          name="category"
                          value={blogForm.category}
                          onChange={handleBlogChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          placeholder="Marketing"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Featured Image URL
                        <input
                          name="featured_image"
                          value={blogForm.featured_image}
                          onChange={handleBlogChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          placeholder="https://example.com/image.jpg"
                        />
                      </label>
                    </div>

                    <label className="block text-sm font-semibold text-accent-500">
                      Excerpt
                      <textarea
                        name="excerpt"
                        value={blogForm.excerpt}
                        onChange={handleBlogChange}
                        rows="3"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Content
                      <textarea
                        name="content"
                        value={blogForm.content}
                        onChange={handleBlogChange}
                        rows="5"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Author
                      <input
                        name="author"
                        value={blogForm.author}
                        onChange={handleBlogChange}
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        placeholder="Md Aziz"
                      />
                    </label>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <button type="submit" disabled={blogLoading} className="btn-primary w-full sm:w-auto">
                        {selectedBlogId ? 'Update Post' : 'Add Post'}
                      </button>
                      <button type="button" onClick={resetBlogForm} className="btn-outline w-full sm:w-auto">
                        Reset
                      </button>
                    </div>

                    {blogMessage && (
                      <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                        {blogMessage}
                      </div>
                    )}
                  </form>
                </div>

                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">Existing Blog Posts</h3>
                  {blogPosts.length === 0 ? (
                    <div className="rounded-3xl border border-red-500/20 bg-black/80 p-6 text-accent-500">
                      No blog posts yet. Create one to publish on the blog page.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {blogPosts.map((post) => (
                        <div key={post.id} className="rounded-3xl border border-red-500/20 bg-black/80 p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="font-semibold text-accent-500">{post.title}</p>
                              <p className="text-sm text-gray-400">{post.category || 'Uncategorized'}</p>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => handleEditBlog(post)} className="btn-outline px-3 py-2">
                                Re-edit
                              </button>
                              <button onClick={() => handleDeleteBlog(post.id)} className="btn-ghost px-3 py-2">
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Testimonials & Reviews</h2>
                  <p className="text-sm text-emerald-300 mt-1">Manage client testimonials shown on the website's scrolling marquee.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {testimonialsLoading ? 'Loading…' : `${testimonialsList.length} reviews`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {/* Form */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">
                    {selectedTestimonialId ? 'Edit Testimonial' : 'New Testimonial'}
                  </h3>
                  <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Client Name
                        <input
                          name="client_name"
                          value={testimonialForm.client_name}
                          onChange={handleTestimonialChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Rating (1-5)
                        <select
                          name="rating"
                          value={testimonialForm.rating}
                          onChange={handleTestimonialChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        >
                          <option value="5">5 Stars</option>
                          <option value="4">4 Stars</option>
                          <option value="3">3 Stars</option>
                          <option value="2">2 Stars</option>
                          <option value="1">1 Star</option>
                        </select>
                      </label>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Client Role
                        <input
                          name="client_role"
                          value={testimonialForm.client_role}
                          onChange={handleTestimonialChange}
                          placeholder="CEO"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Client Company
                        <input
                          name="client_company"
                          value={testimonialForm.client_company}
                          onChange={handleTestimonialChange}
                          placeholder="Acme Corp"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Avatar Image URL
                        <input
                          name="image"
                          value={testimonialForm.image}
                          onChange={handleTestimonialChange}
                          placeholder="https://example.com/avatar.jpg"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Client Social Link (e.g. LinkedIn)
                        <input
                          name="client_social_link"
                          value={testimonialForm.client_social_link}
                          onChange={handleTestimonialChange}
                          placeholder="https://linkedin.com/in/username"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                    </div>

                    <label className="block text-sm font-semibold text-accent-500">
                      Review Content
                      <textarea
                        name="content"
                        value={testimonialForm.content}
                        onChange={handleTestimonialChange}
                        rows="4"
                        placeholder="What did the client say about your services?"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <button type="submit" disabled={testimonialsLoading} className="btn-primary w-full sm:w-auto">
                        {selectedTestimonialId ? 'Update Review' : 'Add Review'}
                      </button>
                      <button type="button" onClick={resetTestimonialForm} className="btn-outline w-full sm:w-auto">
                        Reset
                      </button>
                    </div>

                    {testimonialsMessage && (
                      <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                        {testimonialsMessage}
                      </div>
                    )}
                  </form>
                </div>

                {/* List of existing reviews */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">Existing Testimonials</h3>
                  {testimonialsList.length === 0 ? (
                    <div className="rounded-3xl border border-red-500/20 bg-black/80 p-6 text-accent-500">
                      No custom testimonials yet. Showing default values on homepage.
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                      {testimonialsList.map((testimonial) => (
                        <div key={testimonial.id} className="rounded-3xl border border-red-500/20 bg-black/80 p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="font-semibold text-accent-500">{testimonial.client_name}</p>
                              <p className="text-sm text-gray-400">
                                {testimonial.client_role} {testimonial.client_company ? `at ${testimonial.client_company}` : ''}
                              </p>
                              <div className="flex gap-0.5 mt-1">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                  <span key={i} className="text-red-500 text-xs">★</span>
                                ))}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => handleEditTestimonial(testimonial)} className="btn-outline px-3 py-1.5 text-xs">
                                Edit
                              </button>
                              <button onClick={() => handleDeleteTestimonial(testimonial.id)} className="btn-ghost px-3 py-1.5 text-xs">
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="mt-2 text-xs text-accent-500/80 italic line-clamp-2">"{testimonial.content}"</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Services & Capabilities</h2>
                  <p className="text-sm text-emerald-300 mt-1">Manage marketing and consultancy services shown on the homepage Capabilities section.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {servicesLoading ? 'Loading…' : `${servicesList.length} services`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {/* Form */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">
                    {selectedServiceId ? 'Edit Service' : 'New Service'}
                  </h3>
                  <form onSubmit={handleServiceSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Service Title
                        <input
                          name="title"
                          value={serviceForm.title}
                          onChange={handleServiceChange}
                          placeholder="e.g. UI/UX Experience Design"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Brand Icon
                        <select
                          name="icon"
                          value={serviceForm.icon}
                          onChange={handleServiceChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        >
                          <option value="strategy">Brand Strategy & Consulting (Pillar 1)</option>
                          <option value="uiux">UI/UX Experience Design (Pillar 1)</option>
                          <option value="graphic">Creative Graphic Design (Pillar 1)</option>
                          <option value="marketing">Performance & Digital Marketing (Pillar 2)</option>
                          <option value="seo">SEO Optimization (Pillar 2)</option>
                          <option value="content">Content & Video Production (Pillar 2)</option>
                          <option value="automation">Business Process Automation (Pillar 3)</option>
                          <option value="analytics">Data Analytics & Dashboards (Pillar 3)</option>
                          <option value="dev">Web & App Development (Pillar 3)</option>
                        </select>
                      </label>
                    </div>

                    <label className="block text-sm font-semibold text-accent-500">
                      Description
                      <textarea
                        name="description"
                        value={serviceForm.description}
                        onChange={handleServiceChange}
                        rows="3"
                        placeholder="Provide a description detailing the value of this service capability..."
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Key Inclusions / Features (Comma separated)
                      <input
                        name="features"
                        value={serviceForm.features}
                        onChange={handleServiceChange}
                        placeholder="Feature 1, Feature 2, Feature 3, Feature 4"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      />
                    </label>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Starting Price ($)
                        <input
                          type="number"
                          name="price"
                          value={serviceForm.price}
                          onChange={handleServiceChange}
                          placeholder="e.g. 1500"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Project Duration
                        <input
                          name="duration"
                          value={serviceForm.duration}
                          onChange={handleServiceChange}
                          placeholder="e.g. 2-4 weeks"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <button type="submit" disabled={servicesLoading} className="btn-primary w-full sm:w-auto">
                        {selectedServiceId ? 'Update Service' : 'Add Service'}
                      </button>
                      <button type="button" onClick={resetServiceForm} className="btn-outline w-full sm:w-auto">
                        Reset
                      </button>
                    </div>

                    {servicesMessage && (
                      <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                        {servicesMessage}
                      </div>
                    )}
                  </form>
                </div>

                {/* List */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">Existing Services</h3>
                  {servicesList.length === 0 ? (
                    <div className="rounded-3xl border border-red-500/20 bg-black/80 p-6 text-accent-500">
                      No custom services added yet. Showing default capabilities on the homepage.
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                      {servicesList.map((service) => (
                        <div key={service.id} className="rounded-3xl border border-red-500/20 bg-black/80 p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="font-semibold text-accent-500">{service.title}</p>
                              <div className="flex flex-wrap gap-2 text-xs text-gray-400 mt-1">
                                <span className="rounded-full bg-red-500/10 px-2 py-0.5 border border-red-500/10">Icon: {service.icon}</span>
                                {service.price && <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/10 text-emerald-300">From ${service.price}</span>}
                                {service.duration && <span className="rounded-full bg-blue-500/10 px-2 py-0.5 border border-blue-500/10 text-blue-300">{service.duration}</span>}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => handleEditService(service)} className="btn-outline px-3 py-1.5 text-xs">
                                Edit
                              </button>
                              <button onClick={() => handleDeleteService(service.id)} className="btn-ghost px-3 py-1.5 text-xs">
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="mt-3 text-xs text-accent-500/80 leading-relaxed">{service.description}</p>
                          {service.features && Array.isArray(service.features) && service.features.length > 0 && (
                            <div className="mt-2.5 pt-2 border-t border-red-500/10">
                              <p className="text-[10px] uppercase font-bold text-accent-600 tracking-wider mb-1.5">Key Inclusions:</p>
                              <div className="flex flex-wrap gap-1">
                                {service.features.map((feat, fIdx) => (
                                  <span key={fIdx} className="rounded bg-primary-500/10 px-2 py-0.5 text-[10px] text-primary-300 border border-primary-500/10">
                                    {feat}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Professional Skills</h2>
                  <p className="text-sm text-emerald-300 mt-1">Manage technical and professional skills shown on the homepage Skills section.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {skillsLoading ? 'Loading…' : `${skillsList.length} skills`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {/* Form */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">
                    {selectedSkillId ? 'Edit Skill' : 'New Skill'}
                  </h3>
                  <form onSubmit={handleSkillSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Skill Category
                        <input
                          name="category"
                          value={skillForm.category}
                          onChange={handleSkillChange}
                          placeholder="e.g. Marketing & Branding"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Skill Name
                        <input
                          name="name"
                          value={skillForm.name}
                          onChange={handleSkillChange}
                          placeholder="e.g. SEO"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <button type="submit" disabled={skillsLoading} className="btn-primary w-full sm:w-auto">
                        {selectedSkillId ? 'Update Skill' : 'Add Skill'}
                      </button>
                      <button type="button" onClick={resetSkillForm} className="btn-outline w-full sm:w-auto">
                        Reset
                      </button>
                    </div>

                    {skillsMessage && (
                      <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                        {skillsMessage}
                      </div>
                    )}
                  </form>
                </div>

                {/* List */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">Existing Skills</h3>
                  {skillsList.length === 0 ? (
                    <div className="rounded-3xl border border-red-500/20 bg-black/80 p-6 text-accent-500">
                      No custom skills added yet. Showing default skill groups on the homepage.
                    </div>
                  ) : (
                    <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                      {Object.keys(
                        skillsList.reduce((acc, skill) => {
                          const cat = skill.category || 'Other';
                          if (!acc[cat]) acc[cat] = [];
                          acc[cat].push(skill);
                          return acc;
                        }, {})
                      ).map((category) => {
                        const skillsInCat = skillsList.filter(s => (s.category || 'Other') === category);
                        return (
                          <div key={category} className="rounded-2xl border border-red-500/10 bg-black/60 p-4">
                            <h4 className="text-sm font-semibold text-primary-500 mb-3 border-b border-red-500/10 pb-1.5">{category}</h4>
                            <div className="grid gap-2">
                              {skillsInCat.map((skill) => (
                                <div key={skill.id} className="flex items-center justify-between p-2.5 rounded-xl border border-red-500/5 bg-black/40">
                                  <span className="text-xs text-accent-500 font-medium">{skill.name}</span>
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleEditSkill(skill)}
                                      className="text-[10px] text-accent-500 hover:text-white border border-red-500/20 hover:border-red-500/50 px-2 py-1 rounded transition-all"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => handleDeleteSkill(skill.id)}
                                      className="text-[10px] text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/50 px-2 py-1 rounded transition-all"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">LMS Course Manager</h2>
                  <p className="text-sm text-emerald-300 mt-1">Add, edit, or delete courses. Manage curriculum lectures and upload student study resources dynamically.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {coursesLoading ? 'Loading…' : `${courses.length} courses`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {/* Course Form */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6 space-y-6">
                  <h3 className="text-xl font-semibold text-accent-500">
                    {selectedCourseId ? 'Edit Academy Course' : 'New Academy Course'}
                  </h3>
                  
                  <form onSubmit={handleCourseSubmit} className="space-y-4">
                    <label className="block text-sm font-semibold text-accent-500">
                      Course Title
                      <input
                        name="title"
                        value={courseForm.title}
                        onChange={handleCourseChange}
                        placeholder="Strategic Branding Masterclass"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Description
                      <textarea
                        name="description"
                        value={courseForm.description}
                        onChange={handleCourseChange}
                        rows="3"
                        placeholder="Detail the course contents, takeaways, and value..."
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <div className="grid gap-4 md:grid-cols-3">
                      <label className="block text-sm font-semibold text-accent-500">
                        Level
                        <input
                          name="level"
                          value={courseForm.level}
                          onChange={handleCourseChange}
                          placeholder="e.g. Advanced"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Duration
                        <input
                          name="duration"
                          value={courseForm.duration}
                          onChange={handleCourseChange}
                          placeholder="e.g. 4.5 Hours"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Card Gradient Class
                        <input
                          name="gradient"
                          value={courseForm.gradient}
                          onChange={handleCourseChange}
                          placeholder="from-amber-600 to-primary-700"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                    </div>

                    {/* Lesson Curriculum Sub-form */}
                    <div className="border-t border-primary-500/10 pt-4 space-y-4">
                      <h4 className="text-sm font-bold text-accent-500 uppercase tracking-wider">Curriculum Lessons ({courseLessons.length})</h4>
                      
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={lessonTitle}
                          onChange={(e) => setLessonTitle(e.target.value)}
                          placeholder="Lesson Title (e.g. Intro to Strategy)"
                          className="flex-1 rounded-xl border border-red-700 bg-black/70 px-3 py-2 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                        <input
                          type="text"
                          value={lessonDuration}
                          onChange={(e) => setLessonDuration(e.target.value)}
                          placeholder="Duration (e.g. 10:45)"
                          className="w-24 rounded-xl border border-red-700 bg-black/70 px-3 py-2 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                        <button
                          type="button"
                          onClick={handleAddLesson}
                          className="px-4 py-2 bg-primary-500/10 border border-primary-500/30 hover:bg-primary-500 hover:text-black rounded-xl text-primary-300 font-bold text-xs transition-colors"
                        >
                          Add
                        </button>
                      </div>

                      {courseLessons.length > 0 && (
                        <div className="max-h-36 overflow-y-auto border border-red-500/10 rounded-xl bg-black/40 p-2 space-y-1">
                          {courseLessons.map((l, index) => (
                            <div key={l.id || index} className="flex items-center justify-between p-2 bg-[#050505] rounded-lg border border-red-500/5 text-xs">
                              <span className="text-accent-500 truncate max-w-[15rem]">
                                {index + 1}. {l.title} ({l.duration})
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveLesson(l.id)}
                                className="text-[10px] text-red-400 hover:text-red-300 font-semibold"
                              >
                                Remove
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Resources Upload Sub-form */}
                    <div className="border-t border-primary-500/10 pt-4 space-y-4">
                      <h4 className="text-sm font-bold text-accent-500 uppercase tracking-wider">Study Resources ({courseResources.length})</h4>
                      
                      <div
                        onDragOver={handleResourceDragOver}
                        onDragLeave={handleResourceDragLeave}
                        onDrop={handleResourceDrop}
                        onClick={handleResourceBrowseClick}
                        className={`flex flex-col items-center justify-center rounded-xl border border-dashed p-4 cursor-pointer transition-colors ${
                          resourceDragActive
                            ? 'border-red-500 bg-red-500/10'
                            : 'border-red-700 bg-black/70 hover:border-red-500 hover:bg-black/80'
                        }`}
                      >
                        <p className="text-xs text-accent-500 mb-1 font-semibold">Drag & drop course PDF, XLSX, or ZIP here</p>
                        <p className="text-[10px] text-accent-600">or click to browse files (Max 5MB)</p>
                        <input
                          type="file"
                          ref={resourceFileInputRef}
                          onChange={handleResourceFileInputChange}
                          className="hidden"
                        />
                        {resourceFileError && <p className="text-[10px] text-red-400 mt-1 font-semibold">{resourceFileError}</p>}
                      </div>

                      {courseResources.length > 0 && (
                        <div className="max-h-36 overflow-y-auto border border-red-500/10 rounded-xl bg-black/40 p-2 space-y-1">
                          {courseResources.map((r, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-[#050505] rounded-lg border border-red-500/5 text-xs">
                              <span className="text-accent-500 truncate max-w-[15rem] flex items-center gap-1.5">
                                📁 {r.name} ({r.size})
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveResource(index)}
                                className="text-[10px] text-red-400 hover:text-red-300 font-semibold"
                              >
                                Remove
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center pt-2">
                      <button type="submit" className="btn-primary w-full sm:w-auto">
                        {selectedCourseId ? 'Update Course' : 'Create Course'}
                      </button>
                      <button type="button" onClick={resetCourseForm} className="btn-outline w-full sm:w-auto">
                        Reset
                      </button>
                    </div>

                    {courseMessage && (
                      <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                        {courseMessage}
                      </div>
                    )}
                  </form>
                </div>

                {/* Course List */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-accent-500">Academy Courses Library</h3>
                  {courses.length === 0 ? (
                    <div className="rounded-3xl border border-red-500/20 bg-black/80 p-6 text-accent-500 text-center">
                      No courses uploaded to the database yet. Click Reset to start from default structure.
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[640px] overflow-y-auto pr-2">
                      {courses.map((course) => (
                        <div key={course.id} className="rounded-3xl border border-red-500/25 bg-black/80 p-4 relative overflow-hidden">
                          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${course.gradient || 'from-primary-500 to-accent-500'}`} />
                          
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between pt-2">
                            <div>
                              <h4 className="font-semibold text-accent-500 text-lg">{course.title}</h4>
                              <div className="flex flex-wrap gap-2 text-xs text-gray-400 mt-1.5">
                                <span className="rounded bg-accent-500/10 border border-accent-500/10 px-2 py-0.5 text-accent-400 font-medium text-[10px]">{course.level || 'All Levels'}</span>
                                <span className="rounded bg-emerald-500/10 border border-emerald-500/10 px-2 py-0.5 text-emerald-400 text-[10px]">{course.duration || 'Self-Paced'}</span>
                                <span className="rounded bg-blue-500/10 border border-blue-500/10 px-2 py-0.5 text-blue-400 text-[10px]">{(course.lessons || []).length} Lessons</span>
                                <span className="rounded bg-pink-500/10 border border-pink-500/10 px-2 py-0.5 text-pink-400 text-[10px]">{(course.resources || []).length} Resources</span>
                              </div>
                            </div>
                            <div className="flex gap-2 self-start sm:self-center">
                              <button onClick={() => handleEditCourse(course)} className="btn-outline px-3 py-1.5 text-xs font-semibold">
                                Edit
                              </button>
                              <button onClick={() => handleDeleteCourse(course.id)} className="btn-ghost px-3 py-1.5 text-xs font-semibold">
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">LMS Live Class Scheduler</h2>
                  <p className="text-sm text-emerald-300 mt-1">Schedule and manage live workshops, Zoom calls, or YouTube streams for your students.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {liveClassesLoading ? 'Loading…' : `${liveClasses.length} live sessions`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {/* Live Class Form */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6 space-y-6">
                  <h3 className="text-xl font-semibold text-accent-500">
                    {selectedLiveClassId ? 'Edit Live Class' : 'Schedule Live Class'}
                  </h3>

                  <form onSubmit={handleLiveClassSubmit} className="space-y-4">
                    <label className="block text-sm font-semibold text-accent-500">
                      Class Title
                      <input
                        type="text"
                        name="title"
                        value={liveClassForm.title}
                        onChange={handleLiveClassChange}
                        placeholder="Live Branding Q&A Session"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Description
                      <textarea
                        name="description"
                        value={liveClassForm.description}
                        onChange={handleLiveClassChange}
                        rows="3"
                        placeholder="Topics covered, links, preparation instructions..."
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      />
                    </label>

                    <div className="grid gap-4 md:grid-cols-3">
                      <label className="block text-sm font-semibold text-accent-500">
                        Date
                        <input
                          type="date"
                          name="scheduled_date"
                          value={liveClassForm.scheduled_date}
                          onChange={handleLiveClassChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>

                      <label className="block text-sm font-semibold text-accent-500">
                        Time
                        <input
                          type="time"
                          name="scheduled_time_only"
                          value={liveClassForm.scheduled_time_only}
                          onChange={handleLiveClassChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>

                      <label className="block text-sm font-semibold text-accent-500">
                        Duration
                        <input
                          type="text"
                          name="duration"
                          value={liveClassForm.duration}
                          onChange={handleLiveClassChange}
                          placeholder="e.g. 60 Mins, 1.5 Hours"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Meeting Link
                        <input
                          type="url"
                          name="meeting_link"
                          value={liveClassForm.meeting_link}
                          onChange={handleLiveClassChange}
                          placeholder="https://zoom.us/j/..."
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>

                      <label className="block text-sm font-semibold text-accent-500">
                        Status
                        <select
                          name="status"
                          value={liveClassForm.status}
                          onChange={handleLiveClassChange}
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        >
                          <option value="upcoming">Upcoming</option>
                          <option value="live">Live Now</option>
                          <option value="completed">Completed</option>
                        </select>
                      </label>
                    </div>

                    {liveClassMessage && (
                      <p className={`text-sm font-semibold ${liveClassMessage.includes('successfully') ? 'text-emerald-400' : 'text-red-400'}`}>
                        {liveClassMessage}
                      </p>
                    )}

                    <div className="flex gap-3 pt-2">
                      <button type="submit" className="btn-primary py-3 px-6 rounded-full font-bold">
                        {selectedLiveClassId ? 'Update Session' : 'Schedule Session'}
                      </button>
                      {selectedLiveClassId && (
                        <button type="button" onClick={resetLiveClassForm} className="btn-outline py-3 px-6 rounded-full font-bold">
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Scheduled list */}
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-accent-500">Live Sessions Library</h3>
                  
                  {liveClasses.length === 0 ? (
                    <p className="text-sm text-accent-600 italic">No live sessions scheduled yet.</p>
                  ) : (
                    <div className="space-y-4 max-h-[550px] overflow-y-auto pr-2">
                      {liveClasses.map((lc) => (
                        <div key={lc.id} className="rounded-3xl border border-red-500/25 bg-black/80 p-4 relative overflow-hidden">
                          <div className={`absolute top-0 left-0 right-0 h-1 ${
                            lc.status === 'live'
                              ? 'bg-red-500 animate-pulse'
                              : lc.status === 'completed'
                              ? 'bg-gray-600'
                              : 'bg-emerald-500'
                          }`} />

                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between pt-2">
                            <div>
                              <h4 className="font-semibold text-accent-500 text-lg flex items-center gap-2">
                                {lc.title}
                                {lc.status === 'live' && (
                                  <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                  </span>
                                )}
                              </h4>
                              <p className="text-accent-600 text-xs mt-1 line-clamp-2">{lc.description}</p>
                              
                              <div className="flex flex-wrap gap-2 text-xs text-gray-400 mt-2">
                                <span className={`rounded px-2 py-0.5 font-bold uppercase tracking-wider text-[10px] ${
                                  lc.status === 'live'
                                    ? 'bg-red-500/20 text-red-400 border border-red-500/20'
                                    : lc.status === 'completed'
                                    ? 'bg-gray-500/20 text-gray-400 border border-gray-500/20'
                                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                                }`}>
                                  {lc.status}
                                </span>
                                <span className="rounded bg-primary-500/10 border border-primary-500/10 px-2 py-0.5 text-primary-300 text-[10px]">
                                  📅 {new Date(lc.scheduled_time).toLocaleString()}
                                </span>
                                {lc.duration && (
                                  <span className="rounded bg-accent-500/10 border border-accent-500/10 px-2 py-0.5 text-accent-400 text-[10px]">
                                    ⏱️ {lc.duration}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-emerald-400 font-semibold truncate mt-2">
                                🔗 <a href={lc.meeting_link} target="_blank" rel="noopener noreferrer" className="hover:underline">{lc.meeting_link}</a>
                              </p>
                            </div>

                            <div className="flex gap-2 self-start sm:self-center">
                              <button onClick={() => handleEditLiveClass(lc)} className="btn-outline px-3 py-1.5 text-xs font-semibold">
                                Edit
                              </button>
                              <button onClick={() => handleDeleteLiveClass(lc.id)} className="btn-ghost px-3 py-1.5 text-xs font-semibold">
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Website Brand & Settings</h2>
                  <p className="text-sm text-emerald-300 mt-1">Customize your website's dynamic logo text, upload a brand logo image, and configure social feed embeds.</p>
                </div>
                <span className="inline-flex rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {settingsLoading ? 'Loading…' : (instagramUrl || facebookUrl || logoUrlSetting || logoTextSetting !== 'MD Aziz') ? 'Configured' : 'Default'}
                </span>
              </div>

              <form onSubmit={handleSocialSettingsSave} className="space-y-6">
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Brand Branding Config */}
                  <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5">
                    <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-2">Logo & Typography</h3>
                    <label className="block text-sm font-semibold text-accent-500">
                      Logo Text
                      <input
                        type="text"
                        value={logoTextSetting}
                        onChange={(e) => {
                          setLogoTextSetting(e.target.value);
                          setSettingsMessage('');
                        }}
                        placeholder="MD Aziz"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Logo Size ({logoSizeSetting}px)
                      <div className="flex items-center gap-4 mt-2">
                        <input
                          type="range"
                          min="16"
                          max="160"
                          value={logoSizeSetting}
                          onChange={(e) => {
                            setLogoSizeSetting(parseInt(e.target.value, 10));
                            setSettingsMessage('');
                          }}
                          className="w-full h-2 rounded-lg bg-black/70 border border-red-700 appearance-none cursor-pointer accent-red-500 focus:outline-none"
                        />
                        <span className="text-sm font-bold text-accent-400 min-w-[3rem] text-right">{logoSizeSetting}px</span>
                      </div>
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Header Vertical Padding ({headerPaddingSetting}px)
                      <div className="flex items-center gap-4 mt-2">
                        <input
                          type="range"
                          min="4"
                          max="160"
                          value={headerPaddingSetting}
                          onChange={(e) => {
                            setHeaderPaddingSetting(parseInt(e.target.value, 10));
                            setSettingsMessage('');
                          }}
                          className="w-full h-2 rounded-lg bg-black/70 border border-red-700 appearance-none cursor-pointer accent-red-500 focus:outline-none"
                        />
                        <span className="text-sm font-bold text-accent-400 min-w-[3rem] text-right">{headerPaddingSetting}px</span>
                      </div>
                    </label>
                    
                    <div className="space-y-2">
                      <span className="block text-sm font-semibold text-accent-500">Logo Image (Optional)</span>
                      <div
                        onDragOver={handleLogoDragOver}
                        onDragLeave={handleLogoDragLeave}
                        onDrop={handleLogoDrop}
                        className={`mt-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-6 transition-all min-h-[140px] ${
                          logoDragActive
                            ? 'border-red-500 bg-red-500/10'
                            : 'border-red-700 bg-black/70 hover:border-red-500 hover:bg-black/80'
                        }`}
                      >
                        {logoUrlSetting ? (
                          <div className="relative flex flex-col items-center justify-center p-4 rounded-xl border border-red-500/20 bg-black/50 max-w-full">
                            <img src={logoUrlSetting} alt="Logo Preview" className="max-h-16 object-contain" />
                            <button
                              type="button"
                              onClick={handleRemoveLogoImage}
                              className="absolute -top-2 -right-2 rounded-full bg-red-600 p-1.5 text-white hover:bg-red-500 transition-colors shadow-lg"
                              title="Remove logo image"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </div>
                        ) : (
                          <div className="text-center py-2">
                            <svg className="mx-auto h-8 w-8 text-red-500 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-xs text-gray-400">Drag & drop logo here, or</p>
                            <button
                              type="button"
                              onClick={handleLogoBrowseClick}
                              className="mt-1 text-xs font-semibold text-red-500 hover:text-red-400 underline focus:outline-none"
                            >
                              browse files
                            </button>
                            <input
                              type="file"
                              ref={logoFileInputRef}
                              onChange={handleLogoFileInputChange}
                              accept="image/*"
                              className="hidden"
                            />
                            {logoFileError && <p className="mt-1 text-xs text-red-400 font-semibold">{logoFileError}</p>}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="block text-sm font-semibold text-accent-500">Header Logo Video (Optional)</span>
                      <div
                        onDragOver={handleHeaderVideoDragOver}
                        onDragLeave={handleHeaderVideoDragLeave}
                        onDrop={handleHeaderVideoDrop}
                        className={`mt-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-6 transition-all min-h-[140px] ${
                          headerVideoDragActive
                            ? 'border-red-500 bg-red-500/10'
                            : 'border-red-700 bg-black/70 hover:border-red-500 hover:bg-black/80'
                        }`}
                      >
                        {headerVideoSetting ? (
                          <div className="relative flex flex-col items-center justify-center p-2 rounded-xl border border-red-500/20 bg-black/50 max-w-full">
                            {getYouTubeEmbedUrl(headerVideoSetting) ? (
                              <iframe
                                src={getYouTubeEmbedUrl(headerVideoSetting)}
                                title="Header video logo preview"
                                className="max-h-16 rounded object-cover"
                                style={{ height: `${logoSizeSetting || 32}px`, width: `${logoSizeSetting || 32}px` }}
                                frameBorder="0"
                              />
                            ) : (
                              <video src={headerVideoSetting} autoPlay muted loop playsInline className="max-h-16 rounded object-cover" style={{ height: `${logoSizeSetting || 32}px`, width: `${logoSizeSetting || 32}px` }} />
                            )}
                            <button
                              type="button"
                              onClick={handleRemoveHeaderVideo}
                              className="absolute -top-2 -right-2 rounded-full bg-red-600 p-1.5 text-white hover:bg-red-500 transition-colors shadow-lg"
                              title="Remove header video logo"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </div>
                        ) : (
                          <div className="text-center py-2">
                            <svg className="mx-auto h-8 w-8 text-red-500 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <p className="text-xs text-gray-400">Drag & drop logo video, or</p>
                            <button
                              type="button"
                              onClick={handleHeaderVideoBrowseClick}
                              className="mt-1 text-xs font-semibold text-red-500 hover:text-red-400 underline focus:outline-none"
                            >
                              browse files
                            </button>
                            <input
                              type="file"
                              ref={headerVideoFileInputRef}
                              onChange={handleHeaderVideoFileInputChange}
                              accept="video/*"
                              className="hidden"
                            />
                            {headerVideoFileError && <p className="mt-1 text-xs text-red-400 font-semibold">{headerVideoFileError}</p>}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Social Feed Config */}
                  <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5">
                    <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-2">Social Feed Embeds</h3>
                    <label className="block text-sm font-semibold text-accent-500">
                      Instagram Post URL
                      <input
                        type="url"
                        value={instagramUrl}
                        onChange={handleInstagramChange}
                        placeholder="https://www.instagram.com/p/xxxxx/"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-accent-500">
                      Facebook Page URL
                      <input
                        type="url"
                        value={facebookUrl}
                        onChange={handleFacebookChange}
                        placeholder="https://www.facebook.com/YourPageName"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                      />
                    </label>
                  </div>

                  {/* LMS Config */}
                  <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5">
                    <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-2">LMS Portal Visibility</h3>
                    
                    <div className="flex items-center justify-between py-2 border-b border-red-500/5">
                      <div>
                        <span className="block text-sm font-semibold text-accent-500">Enable LMS for Public</span>
                        <span className="block text-xs text-accent-600 mt-1">If disabled, the LMS page is hidden and direct access is locked for the public.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setLmsVisibleSetting(!lmsVisibleSetting);
                          setSettingsMessage('');
                        }}
                        className={`w-14 h-7 rounded-full p-1 transition-all duration-300 focus:outline-none flex ${
                          lmsVisibleSetting ? 'bg-emerald-500 justify-end' : 'bg-red-500/30 justify-start border border-red-500/30'
                        }`}
                      >
                        <motion.span
                          layout
                          className="w-5 h-5 rounded-full bg-white shadow-md"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <div>
                        <span className="block text-sm font-semibold text-accent-500">Enable Live Classes for Public</span>
                        <span className="block text-xs text-accent-600 mt-1">If disabled, the Live Sessions section is hidden from the public LMS page.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setLiveClassesVisibleSetting(!liveClassesVisibleSetting);
                          setSettingsMessage('');
                        }}
                        className={`w-14 h-7 rounded-full p-1 transition-all duration-300 focus:outline-none flex ${
                          liveClassesVisibleSetting ? 'bg-emerald-500 justify-end' : 'bg-red-500/30 justify-start border border-red-500/30'
                        }`}
                      >
                        <motion.span
                          layout
                          className="w-5 h-5 rounded-full bg-white shadow-md"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Why Work With Section Headers Settings */}
                  <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5 lg:col-span-2">
                    <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-2">"Why Work With" Section Headers</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block text-sm font-semibold text-accent-500">
                        Section Title (HTML Support)
                        <input
                          type="text"
                          value={whyWorkTitleSetting}
                          onChange={(e) => {
                            setWhyWorkTitleSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="Why Work With <span className='text-gradient'>Md Aziz</span>"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Section Subtitle (HTML Support)
                        <textarea
                          value={whyWorkSubtitleSetting}
                          onChange={(e) => {
                            setWhyWorkSubtitleSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="Choose a partner who combines..."
                          rows="2"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          required
                        />
                      </label>
                    </div>
                  </div>

                  {/* Social Profile Links Settings */}
                  <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5 lg:col-span-2">
                    <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-2">Social Media Profile Links</h3>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      <label className="block text-sm font-semibold text-accent-500">
                        Instagram Profile URL
                        <input
                          type="url"
                          value={socialInstagramSetting}
                          onChange={(e) => {
                            setSocialInstagramSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="https://instagram.com/yourusername"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Facebook Profile URL
                        <input
                          type="url"
                          value={socialFacebookSetting}
                          onChange={(e) => {
                            setSocialFacebookSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="https://facebook.com/yourusername"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        LinkedIn Profile URL
                        <input
                          type="url"
                          value={socialLinkedInSetting}
                          onChange={(e) => {
                            setSocialLinkedInSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="https://linkedin.com/in/yourusername"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Twitter / X Profile URL
                        <input
                          type="url"
                          value={socialTwitterSetting}
                          onChange={(e) => {
                            setSocialTwitterSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="https://x.com/yourusername"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        Behance Portfolio URL
                        <input
                          type="url"
                          value={socialBehanceSetting}
                          onChange={(e) => {
                            setSocialBehanceSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="https://behance.net/yourusername"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                      <label className="block text-sm font-semibold text-accent-500">
                        GitHub Profile URL
                        <input
                          type="url"
                          value={socialGithubSetting}
                          onChange={(e) => {
                            setSocialGithubSetting(e.target.value);
                            setSettingsMessage('');
                          }}
                          placeholder="https://github.com/yourusername"
                          className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Entrance Animation Settings */}
                  <div className="space-y-6 rounded-2xl border border-red-500/10 bg-black/40 p-6 lg:col-span-2">
                    <h3 className="text-xl font-bold text-accent-500 border-b border-red-500/10 pb-2 mb-2">Global Entrance Animations</h3>
                    <p className="text-xs text-accent-600 mb-4">Configure default styles for containers and text elements across the website.</p>
                    
                    <div className="space-y-4">
                      <h4 className="text-md font-semibold text-red-500/80 border-b border-white/5 pb-1">Container Entrance Defaults</h4>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <label className="block text-sm font-semibold text-accent-500">
                          Duration (seconds)
                          <input
                            type="number"
                            step="0.05"
                            min="0.05"
                            max="10"
                            value={animDurationSetting}
                            onChange={(e) => {
                              setAnimDurationSetting(parseFloat(e.target.value) || 0.6);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Stagger Delay (seconds)
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            max="5"
                            value={animStaggerSetting}
                            onChange={(e) => {
                              setAnimStaggerSetting(parseFloat(e.target.value) || 0.1);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Initial Delay (seconds)
                          <input
                            type="number"
                            step="0.05"
                            min="0"
                            max="10"
                            value={animDelaySetting}
                            onChange={(e) => {
                              setAnimDelaySetting(parseFloat(e.target.value) || 0.2);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Vertical Slide Offset (px)
                          <input
                            type="number"
                            step="5"
                            min="-500"
                            max="500"
                            value={animYOffsetSetting}
                            onChange={(e) => {
                              setAnimYOffsetSetting(parseInt(e.target.value, 10) || 0);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Horizontal Slide Offset (px)
                          <input
                            type="number"
                            step="5"
                            min="-500"
                            max="500"
                            value={animXOffsetSetting}
                            onChange={(e) => {
                              setAnimXOffsetSetting(parseInt(e.target.value, 10) || 0);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Easing Curve
                          <select
                            value={animTypeSetting}
                            onChange={(e) => {
                              setAnimTypeSetting(e.target.value);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          >
                            <option value="easeOut">Smooth Ease Out (easeOut)</option>
                            <option value="easeInOut">Smooth Ease In & Out (easeInOut)</option>
                            <option value="circOut">Circular Acceleration (circOut)</option>
                            <option value="backOut">Overshoot Bounce (backOut)</option>
                            <option value="linear">Linear constant speed (linear)</option>
                            <option value="anticipate">Anticipate (anticipate)</option>
                          </select>
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Direction
                          <select
                            value={animDirectionSetting}
                            onChange={(e) => {
                              setAnimDirectionSetting(e.target.value);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          >
                            <option value="up">Slide Up</option>
                            <option value="down">Slide Down</option>
                            <option value="left">Slide Left</option>
                            <option value="right">Slide Right</option>
                            <option value="scale">Scale Up</option>
                            <option value="rotate">Rotate</option>
                            <option value="fade">Fade Only</option>
                          </select>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <h4 className="text-md font-semibold text-red-500/80 border-b border-white/5 pb-1">Text & Element Entrance Defaults</h4>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <label className="block text-sm font-semibold text-accent-500">
                          Duration (seconds)
                          <input
                            type="number"
                            step="0.05"
                            min="0.05"
                            max="10"
                            value={textAnimDurationSetting}
                            onChange={(e) => {
                              setTextAnimDurationSetting(parseFloat(e.target.value) || 0.5);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Initial Delay (seconds)
                          <input
                            type="number"
                            step="0.05"
                            min="0"
                            max="10"
                            value={textAnimDelaySetting}
                            onChange={(e) => {
                              setTextAnimDelaySetting(parseFloat(e.target.value) || 0.0);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Vertical Slide Offset (px)
                          <input
                            type="number"
                            step="5"
                            min="-500"
                            max="500"
                            value={textAnimYOffsetSetting}
                            onChange={(e) => {
                              setTextAnimYOffsetSetting(parseInt(e.target.value, 10) || 0);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Horizontal Slide Offset (px)
                          <input
                            type="number"
                            step="5"
                            min="-500"
                            max="500"
                            value={textAnimXOffsetSetting}
                            onChange={(e) => {
                              setTextAnimXOffsetSetting(parseInt(e.target.value, 10) || 0);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          />
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Easing Curve
                          <select
                            value={textAnimTypeSetting}
                            onChange={(e) => {
                              setTextAnimTypeSetting(e.target.value);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          >
                            <option value="easeOut">Smooth Ease Out (easeOut)</option>
                            <option value="easeInOut">Smooth Ease In & Out (easeInOut)</option>
                            <option value="circOut">Circular Acceleration (circOut)</option>
                            <option value="backOut">Overshoot Bounce (backOut)</option>
                            <option value="linear">Linear constant speed (linear)</option>
                            <option value="anticipate">Anticipate (anticipate)</option>
                          </select>
                        </label>
                        <label className="block text-sm font-semibold text-accent-500">
                          Direction
                          <select
                            value={textAnimDirectionSetting}
                            onChange={(e) => {
                              setTextAnimDirectionSetting(e.target.value);
                              setSettingsMessage('');
                            }}
                            className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                          >
                            <option value="up">Slide Up</option>
                            <option value="down">Slide Down</option>
                            <option value="left">Slide Left</option>
                            <option value="right">Slide Right</option>
                            <option value="scale">Scale Up</option>
                            <option value="rotate">Rotate</option>
                            <option value="fade">Fade Only</option>
                          </select>
                        </label>
                      </div>
                    </div>

                    {/* Day-Wise Scheduler Section */}
                    <div className="space-y-4 pt-6 border-t border-white/5">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-lg font-bold text-red-500">Day-Wise Animation Scheduler</h4>
                          <p className="text-xs text-accent-600">Select what kind of animation runs on specific days of the week.</p>
                        </div>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-red-950/80 border border-red-700/50 text-red-400 capitalize">
                          Today is: {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()]}
                        </span>
                      </div>

                      {/* Day Tab Selection */}
                      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                        {['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((day) => {
                          const isActive = schedulerSelectedDay === day;
                          const isCurrentDay = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][new Date().getDay()] === day;
                          const profileType = daySettings[`profile_${day}`] || 'global';
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setSchedulerSelectedDay(day)}
                              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border transition-all ${
                                isActive
                                  ? 'bg-red-600/20 border-red-500 shadow-md text-accent-400 font-bold scale-105'
                                  : 'bg-black/50 border-white/10 text-accent-600 hover:border-red-700/30'
                              } relative`}
                            >
                              <span className="text-xs capitalize">{day.substring(0, 3)}</span>
                              <span className="text-[10px] opacity-75 mt-0.5 capitalize truncate max-w-full px-1">
                                {profileType === 'global' ? 'default' : profileType}
                              </span>
                              {isCurrentDay && (
                                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Config details for the selected day */}
                      <div className="rounded-xl border border-white/5 bg-black/60 p-4 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <label className="block text-sm font-semibold text-accent-500 flex-1">
                            Animation Profile for <span className="text-red-400 capitalize">{schedulerSelectedDay}</span>
                            <select
                              value={daySettings[`profile_${schedulerSelectedDay}`] || 'global'}
                              onChange={(e) => {
                                const val = e.target.value;
                                setDaySettings(prev => ({ ...prev, [`profile_${schedulerSelectedDay}`]: val }));
                                setSettingsMessage('');
                              }}
                              className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                            >
                              <option value="global">Use Global Defaults</option>
                              <option value="cinematic">Cinematic Slow Entry</option>
                              <option value="bouncy">Bouncy Spring Entry</option>
                              <option value="rapid">Rapid Staccato Entry</option>
                              <option value="overshoot">Overshoot Bounce Entry</option>
                              <option value="custom">Custom Overrides...</option>
                            </select>
                          </label>

                          {/* Profile Description Banner */}
                          <div className="flex-1 text-xs text-accent-600 bg-red-950/20 border border-red-900/20 rounded-xl p-3 h-fit self-end">
                            {(() => {
                              const activeProfile = daySettings[`profile_${schedulerSelectedDay}`] || 'global';
                              switch (activeProfile) {
                                case 'global':
                                  return 'Uses the Container & Text Defaults configured above for all entry animations.';
                                case 'cinematic':
                                  return 'Preset: Dramatic, premium feel. 1.2s smooth container fade-ups staggered by 150ms with easeOutExpo curves, 1.0s text fade-ups.';
                                case 'bouncy':
                                  return 'Preset: Energetic, interactive feel. 0.8s spring scale-ins staggered by 80ms with overshoot bounce curves, 0.7s text scale-ins.';
                                case 'rapid':
                                  return 'Preset: Fast, clean feel. 0.4s horizontal entries staggered by 40ms with circular easing, 0.3s text entries.';
                                case 'overshoot':
                                  return 'Preset: Playful drop-down. 0.8s downward overshoot bounces staggered by 100ms, 0.7s text entries.';
                                case 'custom':
                                  return 'Define independent parameters below for containers vs text elements.';
                                default:
                                  return '';
                              }
                            })()}
                          </div>
                        </div>

                        {/* Custom Configuration Overrides Form */}
                        {(daySettings[`profile_${schedulerSelectedDay}`] || 'global') === 'custom' && (
                          <div className="grid gap-6 md:grid-cols-2 pt-2 border-t border-white/5">
                            {/* Custom Container Overrides */}
                            <div className="space-y-4">
                              <h5 className="text-sm font-semibold text-red-400 border-b border-white/5 pb-1">Container Overrides</h5>
                              <div className="grid gap-3 sm:grid-cols-2">
                                <label className="block text-xs font-semibold text-accent-500">
                                  Duration (seconds)
                                  <input
                                    type="number"
                                    step="0.05"
                                    min="0.05"
                                    value={daySettings[`custom_duration_${schedulerSelectedDay}`] ?? 0.6}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value) || 0.6;
                                      setDaySettings(prev => ({ ...prev, [`custom_duration_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Stagger (seconds)
                                  <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={daySettings[`custom_stagger_${schedulerSelectedDay}`] ?? 0.1}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value) || 0.1;
                                      setDaySettings(prev => ({ ...prev, [`custom_stagger_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Initial Delay (seconds)
                                  <input
                                    type="number"
                                    step="0.05"
                                    min="0"
                                    value={daySettings[`custom_delay_${schedulerSelectedDay}`] ?? 0.2}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value) || 0.2;
                                      setDaySettings(prev => ({ ...prev, [`custom_delay_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Vertical Offset (px)
                                  <input
                                    type="number"
                                    step="5"
                                    value={daySettings[`custom_yOffset_${schedulerSelectedDay}`] ?? 30}
                                    onChange={(e) => {
                                      const val = parseInt(e.target.value, 10) || 0;
                                      setDaySettings(prev => ({ ...prev, [`custom_yOffset_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Horizontal Offset (px)
                                  <input
                                    type="number"
                                    step="5"
                                    value={daySettings[`custom_xOffset_${schedulerSelectedDay}`] ?? 0}
                                    onChange={(e) => {
                                      const val = parseInt(e.target.value, 10) || 0;
                                      setDaySettings(prev => ({ ...prev, [`custom_xOffset_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Easing
                                  <select
                                    value={daySettings[`custom_type_${schedulerSelectedDay}`] || 'easeOut'}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setDaySettings(prev => ({ ...prev, [`custom_type_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  >
                                    <option value="easeOut">easeOut</option>
                                    <option value="easeInOut">easeInOut</option>
                                    <option value="circOut">circOut</option>
                                    <option value="backOut">backOut</option>
                                    <option value="linear">linear</option>
                                    <option value="anticipate">anticipate</option>
                                  </select>
                                </label>
                                <label className="block text-xs font-semibold text-accent-500 sm:col-span-2">
                                  Direction
                                  <select
                                    value={daySettings[`custom_direction_${schedulerSelectedDay}`] || 'up'}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setDaySettings(prev => ({ ...prev, [`custom_direction_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  >
                                    <option value="up">Slide Up</option>
                                    <option value="down">Slide Down</option>
                                    <option value="left">Slide Left</option>
                                    <option value="right">Slide Right</option>
                                    <option value="scale">Scale Up</option>
                                    <option value="rotate">Rotate</option>
                                    <option value="fade">Fade Only</option>
                                  </select>
                                </label>
                              </div>
                            </div>

                            {/* Custom Text/Element Overrides */}
                            <div className="space-y-4">
                              <h5 className="text-sm font-semibold text-red-400 border-b border-white/5 pb-1">Text & Element Overrides</h5>
                              <div className="grid gap-3 sm:grid-cols-2">
                                <label className="block text-xs font-semibold text-accent-500">
                                  Duration (seconds)
                                  <input
                                    type="number"
                                    step="0.05"
                                    min="0.05"
                                    value={daySettings[`custom_text_duration_${schedulerSelectedDay}`] ?? 0.5}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value) || 0.5;
                                      setDaySettings(prev => ({ ...prev, [`custom_text_duration_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Initial Delay (seconds)
                                  <input
                                    type="number"
                                    step="0.05"
                                    min="0"
                                    value={daySettings[`custom_text_delay_${schedulerSelectedDay}`] ?? 0.0}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value) || 0.0;
                                      setDaySettings(prev => ({ ...prev, [`custom_text_delay_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Vertical Offset (px)
                                  <input
                                    type="number"
                                    step="5"
                                    value={daySettings[`custom_text_yOffset_${schedulerSelectedDay}`] ?? 20}
                                    onChange={(e) => {
                                      const val = parseInt(e.target.value, 10) || 0;
                                      setDaySettings(prev => ({ ...prev, [`custom_text_yOffset_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Horizontal Offset (px)
                                  <input
                                    type="number"
                                    step="5"
                                    value={daySettings[`custom_text_xOffset_${schedulerSelectedDay}`] ?? 0}
                                    onChange={(e) => {
                                      const val = parseInt(e.target.value, 10) || 0;
                                      setDaySettings(prev => ({ ...prev, [`custom_text_xOffset_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  />
                                </label>
                                <label className="block text-xs font-semibold text-accent-500">
                                  Easing
                                  <select
                                    value={daySettings[`custom_text_type_${schedulerSelectedDay}`] || 'easeOut'}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setDaySettings(prev => ({ ...prev, [`custom_text_type_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  >
                                    <option value="easeOut">easeOut</option>
                                    <option value="easeInOut">easeInOut</option>
                                    <option value="circOut">circOut</option>
                                    <option value="backOut">backOut</option>
                                    <option value="linear">linear</option>
                                    <option value="anticipate">anticipate</option>
                                  </select>
                                </label>
                                <label className="block text-xs font-semibold text-accent-500 sm:col-span-2">
                                  Direction
                                  <select
                                    value={daySettings[`custom_text_direction_${schedulerSelectedDay}`] || 'up'}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setDaySettings(prev => ({ ...prev, [`custom_text_direction_${schedulerSelectedDay}`]: val }));
                                    }}
                                    className="mt-1.5 w-full rounded-lg border border-red-700/50 bg-black/80 px-3 py-2 text-accent-500 text-xs outline-none focus:border-red-500"
                                  >
                                    <option value="up">Slide Up</option>
                                    <option value="down">Slide Down</option>
                                    <option value="left">Slide Left</option>
                                    <option value="right">Slide Right</option>
                                    <option value="scale">Scale Up</option>
                                    <option value="rotate">Rotate</option>
                                    <option value="fade">Fade Only</option>
                                  </select>
                                </label>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={settingsLoading}
                    className="btn-primary w-full sm:w-auto"
                  >
                    Save Settings
                  </button>
                  <button
                    type="button"
                    onClick={fetchSocialSettings}
                    className="btn-outline w-full sm:w-auto"
                  >
                    Reload
                  </button>
                </div>

                {settingsMessage && (
                  <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                    {settingsMessage}
                  </div>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex items-center justify-between mb-6 gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Why Work With - Feature Cards</h2>
                  <p className="text-sm text-emerald-300 mt-1">Manage the benefit items displayed on your landing page.</p>
                </div>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {benefits.length} features
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
                {/* Form */}
                <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5">
                  <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-4">
                    {selectedBenefitId ? 'Edit Feature Card' : 'Add Feature Card'}
                  </h3>
                  <form onSubmit={handleBenefitSubmit} className="space-y-4">
                    <label className="block text-sm font-semibold text-accent-500">
                      Feature Title
                      <input
                        type="text"
                        value={benefitTitle}
                        onChange={(e) => {
                          setBenefitTitle(e.target.value);
                          setBenefitMessage('');
                        }}
                        placeholder="e.g. 24/7 Premium Support"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                        disabled={benefitSaving}
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Feature Description
                      <textarea
                        value={benefitDescription}
                        onChange={(e) => {
                          setBenefitDescription(e.target.value);
                          setBenefitMessage('');
                        }}
                        placeholder="Provide details about this feature..."
                        rows="3"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                        disabled={benefitSaving}
                      />
                    </label>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={benefitSaving}
                        className="btn-outline px-6 py-2.5 rounded-xl border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-accent-500 font-semibold transition-all disabled:opacity-50"
                      >
                        {selectedBenefitId ? 'Update Card' : 'Create Card'}
                      </button>
                      {selectedBenefitId && (
                        <button
                          type="button"
                          onClick={resetBenefitForm}
                          disabled={benefitSaving}
                          className="btn-ghost px-6 py-2.5 rounded-xl text-accent-500 font-semibold transition-all disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                    </div>

                    {benefitMessage && (
                      <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500 mt-4">
                        {benefitMessage}
                      </div>
                    )}
                  </form>
                </div>

                {/* List */}
                <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5">
                  <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-4">Existing Cards</h3>
                  {benefits.length === 0 ? (
                    <div className="rounded-2xl border border-red-500/20 bg-black/70 p-6 text-accent-500 text-center">
                      No feature cards created yet.
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                      {benefits.map((benefit) => (
                        <div key={benefit.id} className="rounded-2xl border border-red-500/10 bg-black/60 p-4">
                          <div className="flex items-center justify-between gap-4">
                            <h4 className="font-semibold text-primary-500">{benefit.title}</h4>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditBenefit(benefit)}
                                disabled={benefitSaving}
                                className="text-xs text-blue-400 hover:text-blue-300 transition-all"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteBenefit(benefit.id, benefit.title)}
                                disabled={benefitSaving}
                                className="text-xs text-red-400 hover:text-red-300 transition-all font-bold"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-accent-500/80 mt-2 leading-relaxed">{benefit.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Profile Introduction (About Settings)</h2>
                  <p className="text-sm text-emerald-300 mt-1">Configure your homepage intro heading, description bio, and specialty pill tags.</p>
                </div>
                <span className="inline-flex rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {aboutLoading ? 'Saving…' : 'Configured'}
                </span>
              </div>

              <form onSubmit={handleAboutSettingsSave} className="space-y-6">
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Left Column: Heading, Description, Specialty Pills */}
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-accent-500">
                      Heading (Supports HTML, e.g. &lt;span class="text-gradient"&gt;Md Aziz&lt;/span&gt;)
                      <input
                        type="text"
                        value={aboutHeadingSetting}
                        onChange={(e) => {
                          setAboutHeadingSetting(e.target.value);
                          setAboutMessage('');
                        }}
                        placeholder="Hi, I'm <span class='text-gradient'>Md Aziz</span>"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Description Bio (Supports HTML, e.g. &lt;strong&gt;Bold Text&lt;/strong&gt;)
                      <textarea
                        value={aboutDescriptionSetting}
                        onChange={(e) => {
                          setAboutDescriptionSetting(e.target.value);
                          setAboutMessage('');
                        }}
                        rows="4"
                        placeholder="I am a passionate Branding & Digital Solutions Specialist..."
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>

                    <label className="block text-sm font-semibold text-accent-500">
                      Specialty Pills (Comma separated)
                      <input
                        type="text"
                        value={aboutSpecialtiesSetting}
                        onChange={(e) => {
                          setAboutSpecialtiesSetting(e.target.value);
                          setAboutMessage('');
                        }}
                        placeholder="Creative Branding, Performance Marketing, Website Development"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>
                  </div>

                  {/* Right Column: Hero Background Video */}
                  <div className="space-y-4 rounded-2xl border border-red-500/10 bg-black/40 p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-accent-500 border-b border-red-500/10 pb-2 mb-4">Hero Background Video</h3>
                      <label className="block text-sm font-semibold text-accent-500">
                        Upload Loop Video
                        <div
                          onDragOver={handleVideoDragOver}
                          onDragLeave={handleVideoDragLeave}
                          onDrop={handleVideoDrop}
                          className={`mt-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 transition-all min-h-[160px] ${
                            videoDragActive
                              ? 'border-red-500 bg-red-500/10'
                              : 'border-red-700 bg-black/70 hover:border-red-500 hover:bg-black/80'
                          }`}
                        >
                          {heroVideoSetting && heroVideoSetting !== '/hero-video.mp4' ? (
                            <div className="relative flex flex-col items-center justify-center p-2 rounded-xl border border-red-500/20 bg-black/55 w-full max-w-xs">
                              {getYouTubeEmbedUrl(heroVideoSetting) ? (
                                <iframe
                                  src={getYouTubeEmbedUrl(heroVideoSetting)}
                                  title="Hero video preview"
                                  className="max-h-24 w-full rounded-lg object-cover"
                                  frameBorder="0"
                                />
                              ) : (
                                <video src={heroVideoSetting} controls className="max-h-24 w-full rounded-lg object-cover" />
                              )}
                              <button
                                type="button"
                                onClick={handleRemoveHeroVideo}
                                className="absolute -top-2 -right-2 rounded-full bg-red-600 p-1.5 text-white hover:bg-red-500 transition-colors shadow-lg"
                                title="Reset to default video"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                              </button>
                            </div>
                          ) : (
                            <div className="text-center py-2">
                              <svg className="mx-auto h-10 w-10 text-red-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                              <p className="text-xs text-gray-400">Drag & drop background video, or</p>
                              <button
                                type="button"
                                onClick={handleVideoBrowseClick}
                                className="mt-2 text-xs font-semibold text-red-500 hover:text-red-400 underline focus:outline-none"
                              >
                                browse files
                              </button>
                              <input
                                type="file"
                                ref={videoFileInputRef}
                                onChange={handleVideoFileInputChange}
                                accept="video/*"
                                className="hidden"
                              />
                              {videoFileError && <p className="mt-2 text-xs text-red-400 font-semibold">{videoFileError}</p>}
                            </div>
                          )}
                        </div>
                      </label>
                    </div>
                    {heroVideoSetting === '/hero-video.mp4' && (
                      <p className="text-xs text-emerald-400/80 mt-2 font-medium">Currently using default system background video loop.</p>
                    )}
                  </div>
                </div>

                {/* Sub-page Hero Media Settings */}
                <div className="border-t border-red-500/10 pt-6 mt-6">
                  <h3 className="text-lg font-semibold text-accent-500 mb-4">Sub-page Hero Media (Video & Banner)</h3>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    
                    {/* Services Page */}
                    <div className="bg-black/40 border border-red-500/10 rounded-2xl p-5 space-y-4">
                      <h4 className="font-bold text-primary-500 text-sm border-b border-red-500/10 pb-2">Services Hero Media</h4>
                      <div className="space-y-2">
                        <label className="block text-xs text-accent-600 font-bold mb-1">VIDEO LINK OR UPLOAD</label>
                        <input
                          type="text"
                          value={servicesHeroVideoSetting.startsWith('data:') ? 'Local video uploaded (base64)' : servicesHeroVideoSetting}
                          disabled={servicesHeroVideoSetting.startsWith('data:')}
                          onChange={(e) => setServicesHeroVideoSetting(e.target.value)}
                          placeholder="e.g. /services-hero.mp4 or YouTube URL"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500 disabled:opacity-60"
                        />
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-red-700 hover:border-red-500 bg-black/40 hover:bg-black/60 cursor-pointer text-[10px] font-bold text-accent-500 transition-all">
                            <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <span>Upload Video File</span>
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleSubPageVideoUpload(file, setServicesHeroVideoSetting);
                              }}
                            />
                          </label>
                          {servicesHeroVideoSetting && (
                            <button
                              type="button"
                              onClick={() => setServicesHeroVideoSetting('')}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-300 text-[10px] font-bold transition-all"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-accent-600 font-bold mb-1.5">BANNER IMAGE URL</label>
                        <input
                          type="text"
                          value={servicesHeroBannerSetting}
                          onChange={(e) => setServicesHeroBannerSetting(e.target.value)}
                          placeholder="e.g. /services-banner.jpg"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    {/* Portfolio Page */}
                    <div className="bg-black/40 border border-red-500/10 rounded-2xl p-5 space-y-4">
                      <h4 className="font-bold text-primary-500 text-sm border-b border-red-500/10 pb-2">Portfolio Hero Media</h4>
                      <div className="space-y-2">
                        <label className="block text-xs text-accent-600 font-bold mb-1">VIDEO LINK OR UPLOAD</label>
                        <input
                          type="text"
                          value={portfolioHeroVideoSetting.startsWith('data:') ? 'Local video uploaded (base64)' : portfolioHeroVideoSetting}
                          disabled={portfolioHeroVideoSetting.startsWith('data:')}
                          onChange={(e) => setPortfolioHeroVideoSetting(e.target.value)}
                          placeholder="e.g. /portfolio-hero.mp4 or YouTube URL"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500 disabled:opacity-60"
                        />
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-red-700 hover:border-red-500 bg-black/40 hover:bg-black/60 cursor-pointer text-[10px] font-bold text-accent-500 transition-all">
                            <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <span>Upload Video File</span>
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleSubPageVideoUpload(file, setPortfolioHeroVideoSetting);
                              }}
                            />
                          </label>
                          {portfolioHeroVideoSetting && (
                            <button
                              type="button"
                              onClick={() => setPortfolioHeroVideoSetting('')}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-300 text-[10px] font-bold transition-all"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-accent-600 font-bold mb-1.5">BANNER IMAGE URL</label>
                        <input
                          type="text"
                          value={portfolioHeroBannerSetting}
                          onChange={(e) => setPortfolioHeroBannerSetting(e.target.value)}
                          placeholder="e.g. /portfolio-banner.jpg"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    {/* LMS Page */}
                    <div className="bg-black/40 border border-red-500/10 rounded-2xl p-5 space-y-4">
                      <h4 className="font-bold text-primary-500 text-sm border-b border-red-500/10 pb-2">LMS / Academy Hero Media</h4>
                      <div className="space-y-2">
                        <label className="block text-xs text-accent-600 font-bold mb-1">VIDEO LINK OR UPLOAD</label>
                        <input
                          type="text"
                          value={lmsHeroVideoSetting.startsWith('data:') ? 'Local video uploaded (base64)' : lmsHeroVideoSetting}
                          disabled={lmsHeroVideoSetting.startsWith('data:')}
                          onChange={(e) => setLmsHeroVideoSetting(e.target.value)}
                          placeholder="e.g. /academy-hero.mp4 or YouTube URL"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500 disabled:opacity-60"
                        />
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-red-700 hover:border-red-500 bg-black/40 hover:bg-black/60 cursor-pointer text-[10px] font-bold text-accent-500 transition-all">
                            <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <span>Upload Video File</span>
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleSubPageVideoUpload(file, setLmsHeroVideoSetting);
                              }}
                            />
                          </label>
                          {lmsHeroVideoSetting && (
                            <button
                              type="button"
                              onClick={() => setLmsHeroVideoSetting('')}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-300 text-[10px] font-bold transition-all"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-accent-600 font-bold mb-1.5">BANNER IMAGE URL</label>
                        <input
                          type="text"
                          value={lmsHeroBannerSetting}
                          onChange={(e) => setLmsHeroBannerSetting(e.target.value)}
                          placeholder="e.g. /academy-banner.jpg"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    {/* Blog Page */}
                    <div className="bg-black/40 border border-red-500/10 rounded-2xl p-5 space-y-4">
                      <h4 className="font-bold text-primary-500 text-sm border-b border-red-500/10 pb-2">Blog Hero Media</h4>
                      <div className="space-y-2">
                        <label className="block text-xs text-accent-600 font-bold mb-1">VIDEO LINK OR UPLOAD</label>
                        <input
                          type="text"
                          value={blogHeroVideoSetting.startsWith('data:') ? 'Local video uploaded (base64)' : blogHeroVideoSetting}
                          disabled={blogHeroVideoSetting.startsWith('data:')}
                          onChange={(e) => setBlogHeroVideoSetting(e.target.value)}
                          placeholder="e.g. /blog-hero.mp4 or YouTube URL"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500 disabled:opacity-60"
                        />
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-red-700 hover:border-red-500 bg-black/40 hover:bg-black/60 cursor-pointer text-[10px] font-bold text-accent-500 transition-all">
                            <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <span>Upload Video File</span>
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleSubPageVideoUpload(file, setBlogHeroVideoSetting);
                              }}
                            />
                          </label>
                          {blogHeroVideoSetting && (
                            <button
                              type="button"
                              onClick={() => setBlogHeroVideoSetting('')}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-300 text-[10px] font-bold transition-all"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-accent-600 font-bold mb-1.5">BANNER IMAGE URL</label>
                        <input
                          type="text"
                          value={blogHeroBannerSetting}
                          onChange={(e) => setBlogHeroBannerSetting(e.target.value)}
                          placeholder="e.g. /blog-banner.jpg"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    {/* Contact Page */}
                    <div className="bg-black/40 border border-red-500/10 rounded-2xl p-5 space-y-4">
                      <h4 className="font-bold text-primary-500 text-sm border-b border-red-500/10 pb-2">Contact Hero Media</h4>
                      <div className="space-y-2">
                        <label className="block text-xs text-accent-600 font-bold mb-1">VIDEO LINK OR UPLOAD</label>
                        <input
                          type="text"
                          value={contactHeroVideoSetting.startsWith('data:') ? 'Local video uploaded (base64)' : contactHeroVideoSetting}
                          disabled={contactHeroVideoSetting.startsWith('data:')}
                          onChange={(e) => setContactHeroVideoSetting(e.target.value)}
                          placeholder="e.g. /contact-hero.mp4 or YouTube URL"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500 disabled:opacity-60"
                        />
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-red-700 hover:border-red-500 bg-black/40 hover:bg-black/60 cursor-pointer text-[10px] font-bold text-accent-500 transition-all">
                            <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <span>Upload Video File</span>
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleSubPageVideoUpload(file, setContactHeroVideoSetting);
                              }}
                            />
                          </label>
                          {contactHeroVideoSetting && (
                            <button
                              type="button"
                              onClick={() => setContactHeroVideoSetting('')}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-300 text-[10px] font-bold transition-all"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-accent-600 font-bold mb-1.5">BANNER IMAGE URL</label>
                        <input
                          type="text"
                          value={contactHeroBannerSetting}
                          onChange={(e) => setContactHeroBannerSetting(e.target.value)}
                          placeholder="e.g. /contact-banner.jpg"
                          className="w-full rounded-xl border border-red-700 bg-black/70 px-4 py-2.5 text-xs text-accent-500 outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center pt-4">
                  <button
                    type="submit"
                    disabled={aboutLoading}
                    className="btn-primary w-full sm:w-auto"
                  >
                    Save Profile & Hero Settings
                  </button>
                  <button
                    type="button"
                    onClick={fetchSocialSettings}
                    className="btn-outline w-full sm:w-auto"
                  >
                    Reload
                  </button>
                </div>

                {aboutMessage && (
                  <div className="rounded-2xl border border-red-500/40 bg-black/70 px-4 py-3 text-accent-500">
                    {aboutMessage}
                  </div>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Admin Access Control</h2>
                  <p className="text-sm text-emerald-300 mt-1">Add or remove administrators authorized to access this panel.</p>
                </div>
                <span className="inline-flex rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {adminLoading ? 'Loading…' : `${adminEmailsList.length} Admins`}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">Add Administrator</h3>
                  <form onSubmit={handleAddAdmin} className="space-y-4">
                    <label className="block text-sm font-semibold text-accent-500">
                      Email Address
                      <input
                        type="email"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="newadmin@example.com"
                        className="mt-2 w-full rounded-xl border border-red-700 bg-black/70 px-4 py-3 text-accent-500 outline-none focus:border-red-500"
                        required
                      />
                    </label>
                    <button
                      type="submit"
                      disabled={adminLoading}
                      className="btn-primary w-full sm:w-auto"
                    >
                      Authorize Admin
                    </button>
                    {adminMessage && (
                      <div className="mt-4 text-sm text-yellow-300 font-semibold">
                        {adminMessage}
                      </div>
                    )}
                  </form>
                </div>

                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6">
                  <h3 className="text-xl font-semibold text-accent-500 mb-4">Current Administrators</h3>
                  {adminLoading && adminEmailsList.length === 0 ? (
                    <p className="text-accent-500">Loading administrators...</p>
                  ) : (
                    <div className="space-y-3">
                      {adminEmailsList.map((email) => {
                        const isPrimary = email.toLowerCase() === 'mdaziz01092004@gmail.com';
                        return (
                          <div key={email} className="flex items-center justify-between p-3 rounded-xl border border-red-500/10 bg-black/55">
                            <div>
                              <p className="text-sm font-semibold text-accent-500">{email}</p>
                              {isPrimary && (
                                <span className="text-xs text-yellow-500 font-medium">Primary Admin</span>
                              )}
                            </div>
                            {!isPrimary && (
                              <button
                                onClick={() => handleRemoveAdmin(email)}
                                className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/80 px-2.5 py-1 rounded-lg transition-colors"
                              >
                                Revoke
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="mt-10 space-y-6">
            <div className="rounded-3xl border border-red-700 bg-black/80 p-8 shadow-xl shadow-red-500/10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-accent-500">Contact Messages</h2>
                  <p className="text-sm text-emerald-300 mt-1">Review incoming contact form submissions here.</p>
                  {unreadCount > 0 && (
                    <p className="mt-2 text-sm font-semibold text-yellow-300">
                      {unreadCount} new message{unreadCount === 1 ? '' : 's'}
                    </p>
                  )}
                </div>
                <span className="inline-flex rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {contactLoading ? 'Loading…' : `${contacts.length} messages`}
                </span>
              </div>

              {contactError && <p className="text-red-400">{contactError}</p>}

              {contacts.length === 0 ? (
                <div className="rounded-3xl border border-red-500/20 bg-black/70 p-6 text-accent-500">
                  No contact messages yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="rounded-3xl border border-red-500/20 bg-black/70 p-5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-lg font-semibold text-accent-500">{contact.name}</p>
                          <p className="text-sm text-emerald-300">{contact.email}</p>
                          <p className="text-sm text-accent-500">{contact.phone || 'No phone provided'}</p>
                        </div>
                        <div className="text-right text-sm text-accent-500">
                          <p>{new Date(contact.created_at).toLocaleString()}</p>
                          <span className={`inline-flex rounded-full px-2 py-1 text-xs ${contact.read ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                            {contact.read ? 'Read' : 'New'}
                          </span>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-accent-500 whitespace-pre-line">{contact.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AdminPortfolio;
