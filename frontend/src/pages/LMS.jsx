import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore, useCoursesStore, useLiveClassesStore } from '../context/store';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';
import { getYouTubeEmbedUrl } from '../utils/helpers';

const parseJwt = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

const LiveClassCountdown = ({ scheduledTime }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(scheduledTime) - +new Date();
      if (difference <= 0) {
        setTimeLeft('Started');
        return;
      }

      const parts = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };

      const partsStr = [];
      if (parts.days > 0) partsStr.push(`${parts.days}d`);
      if (parts.hours > 0 || parts.days > 0) partsStr.push(`${parts.hours}h`);
      partsStr.push(`${parts.minutes}m`);
      partsStr.push(`${parts.seconds}s`);

      setTimeLeft(partsStr.join(' '));
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [scheduledTime]);

  return <span>{timeLeft}</span>;
};

const LMS = () => {
  const { ref, inView } = useInViewAnimation();
  const { lmsVisible, liveClassesVisible, lmsHeroVideo, lmsHeroBanner, fetchLogoSettings } = useUIStore();
  const { courses, loading, fetchCourses } = useCoursesStore();
  const { liveClasses, fetchLiveClasses } = useLiveClassesStore();
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerTab, setPlayerTab] = useState('about'); // about, resources, discussion
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState({});

  // Verify Admin role to bypass locked page
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      const decoded = parseJwt(token);
      if (decoded && decoded.role === 'admin' && decoded.email) {
        setIsAdmin(true);
      }
    }
    fetchCourses();
    fetchLiveClasses();
    fetchLogoSettings();
  }, [fetchCourses, fetchLiveClasses, fetchLogoSettings]);

  // Load comments mock structure when courses load
  useEffect(() => {
    if (courses && courses.length > 0) {
      const mockComments = {};
      courses.forEach(c => {
        mockComments[c.id] = [
          { id: 1, user: 'Sarah Jenkins', role: 'Brand Manager', text: `Engaging material. The structured frameworks in this course are extremely detailed!`, date: '2 days ago' },
          { id: 2, user: 'Marcus Miller', role: 'Developer', text: `Very practical workflow walkthroughs. Rebuilding my strategies based on this.`, date: '1 day ago' }
        ];
      });
      setComments(mockComments);
    }
  }, [courses]);

  const handleOpenCourse = (course) => {
    setSelectedCourse(course);
    // Safe check for lessons
    const courseLessons = course.lessons || [];
    setActiveLesson(courseLessons.length > 0 ? courseLessons[0] : null);
    setIsPlaying(false);
    setPlayerTab('about');
  };

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedCourse) return;

    const newCommentObj = {
      id: Date.now(),
      user: isAdmin ? 'Md Aziz (Instructor)' : 'Anonymous Student',
      role: isAdmin ? 'Administrator' : 'Student',
      text: newComment.trim(),
      date: 'Just now'
    };

    setComments((prev) => ({
      ...prev,
      [selectedCourse.id]: [newCommentObj, ...(prev[selectedCourse.id] || [])]
    }));
    setNewComment('');
  };

  const handleDownloadResource = (res) => {
    if (res.fileData && res.fileData.startsWith('data:')) {
      try {
        const link = document.createElement('a');
        link.href = res.fileData;
        link.download = res.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.error('Download failed:', err);
        window.alert('Unable to process file download. Please try again.');
      }
    } else {
      window.alert(`This resource template is currently offline or is a link resource: ${res.name}`);
    }
  };

  // Check visibility and authorization
  const isAccessible = lmsVisible || isAdmin;

  if (!isAccessible) {
    return (
      <>
        <Helmet>
          <title>MD Aziz Academy | Learning Portal Locked</title>
          <meta name="description" content="Learning management system is coming soon." />
        </Helmet>
        <div className="min-h-screen bg-transparent flex flex-col items-center justify-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-md w-full text-center p-8 rounded-[2.5rem] border border-white/10 bg-[#020816]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/30 flex items-center justify-center animate-pulse">
              <svg className="w-10 h-10 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-accent-500 mb-3">
              MD Aziz <span className="text-gradient">Academy</span>
            </h1>
            <p className="text-accent-600 mb-6 leading-relaxed">
              The learning portal is currently undergoing scheduled maintenance or is locked for the public. Stay tuned for premium masterclass releases!
            </p>
            <Link
              to="/"
              className="inline-block btn-primary w-full py-3.5 rounded-full font-semibold transition-all"
            >
              Return to Homepage
            </Link>
          </motion.div>
        </div>
      </>
    );
  }

  const filteredCourses = courses;

  return (
    <>
      <Helmet>
        <title>Academy & Courses | MD Aziz</title>
        <meta name="description" content="Explore premium digital branding, marketing, and automation masterclasses." />
      </Helmet>

      {/* Hero Header Section */}
      <section ref={ref} className="pt-36 pb-16 bg-transparent relative overflow-hidden">
        {/* Glow background circles */}
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-primary-900/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-accent-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 max-w-4xl mx-auto"
          >
            {/* Page Hero Video/Banner Panel */}
            {(lmsHeroVideo || lmsHeroBanner) && (
              <motion.div
                variants={itemVariants}
                className="iframe-video-container relative h-48 md:h-80 rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 mb-8 bg-gradient-to-br from-red-950/20 via-black/80 to-black"
              >
                {lmsHeroBanner && (
                  <img
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={lmsHeroBanner}
                    alt="LMS Hero Banner Placeholder"
                  />
                )}
                {lmsHeroVideo && (
                  getYouTubeEmbedUrl(lmsHeroVideo) ? (
                    <iframe
                      key={lmsHeroVideo}
                      src={getYouTubeEmbedUrl(lmsHeroVideo)}
                      title="LMS Hero background video"
                      className="pointer-events-none"
                      frameBorder="0"
                      allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={lmsHeroVideo}
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      src={lmsHeroVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  )
                )}
                <div className="absolute inset-0 bg-black/40 z-20" />
              </motion.div>
            )}

            {isAdmin && (
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs text-red-300 font-semibold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                Admin Bypass View
              </motion.div>
            )}
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-accent-500 leading-tight">
              MD Aziz <span className="text-gradient">Academy</span>
            </h1>
            <p className="text-lg md:text-xl text-accent-600 leading-relaxed max-w-2xl mx-auto">
              Master premium branding strategy, automation structures, and performance marketing framework systems to scale your business.
            </p>

            {/* Academy Quick Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-6 border-t border-primary-500/10 mt-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-500">{courses.length}</p>
                <p className="text-xs text-accent-600 mt-1 font-semibold uppercase tracking-wider">Premium Courses</p>
              </div>
              <div className="text-center border-x border-primary-500/10">
                <p className="text-3xl font-bold text-accent-500">
                  {courses.reduce((acc, c) => acc + (c.lessons?.length || 0), 0)}+
                </p>
                <p className="text-xs text-accent-600 mt-1 font-semibold uppercase tracking-wider">Lectures Available</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-emerald-400">Self</p>
                <p className="text-xs text-accent-600 mt-1 font-semibold uppercase tracking-wider">Paced Learning</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Area */}
      <section className="pb-28 bg-transparent">
        <div className="container mx-auto px-4">
          {/* Live Masterclasses & Workshops */}
          {(() => {
            if (!liveClassesVisible && !isAdmin) return null;
            const activeLiveClasses = liveClasses.filter(lc => lc.status === 'live');
            const upcomingLiveClasses = liveClasses.filter(lc => lc.status === 'upcoming');
            
            if (activeLiveClasses.length === 0 && upcomingLiveClasses.length === 0) return null;

            return (
              <div className="max-w-6xl mx-auto mb-16 space-y-6">
                <h2 className="text-3xl font-extrabold text-accent-500 border-b border-primary-500/10 pb-3">
                  🔴 Live <span className="text-gradient">Sessions</span>
                </h2>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Active Live Classes */}
                  {activeLiveClasses.map(lc => (
                    <motion.a
                      key={lc.id}
                      href={lc.meeting_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={itemVariants}
                      className="relative rounded-[2rem] border border-white/10 bg-[#020816]/45 hover:border-primary-500/40 p-6 flex flex-col justify-between transition-all duration-300 shadow-2xl shadow-black/80 backdrop-blur-xl overflow-hidden group cursor-pointer text-left block shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    >
                      <div className="absolute top-0 right-0 h-10 w-24 bg-primary-500/10 rounded-bl-[2rem] flex items-center justify-center border-l border-b border-primary-500/30 animate-pulse">
                        <span className="flex h-2.5 w-2.5 relative mr-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500"></span>
                        </span>
                        <span className="text-[10px] font-extrabold text-primary-400 uppercase tracking-widest">LIVE NOW</span>
                      </div>

                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full border border-primary-500/10">
                          Active Interactive Session
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-4 mb-2 transition-colors group-hover:text-primary-400 group-hover:underline">
                          {lc.title}
                        </h3>
                        <p className="text-accent-600 text-sm leading-relaxed mb-6">
                          {lc.description || 'Join this live session to interact directly with Md Aziz, ask questions, and learn advanced digital strategies in real-time.'}
                        </p>
                      </div>

                      <div className="border-t border-primary-500/10 pt-4 flex items-center justify-between">
                        <div className="text-xs text-accent-600 font-semibold uppercase tracking-wider">
                          ⏱️ Duration: {lc.duration || '60 Mins'}
                        </div>
                        <div
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500 text-white font-bold text-sm shadow-lg shadow-black/40 group-hover:bg-primary-600 transition-all transform group-hover:scale-105 active:scale-95 duration-200"
                        >
                          Join Live Session
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </div>
                      </div>
                    </motion.a>
                  ))}

                  {/* Upcoming Live Classes */}
                  {upcomingLiveClasses.map(lc => (
                    <motion.a
                      key={lc.id}
                      href={lc.meeting_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={itemVariants}
                      className="relative rounded-[2rem] border border-white/10 bg-[#020816]/45 hover:border-emerald-500/40 p-6 flex flex-col justify-between transition-all duration-300 shadow-xl backdrop-blur-xl overflow-hidden group cursor-pointer text-left block shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    >
                      <div className="absolute top-0 right-0 h-10 px-4 bg-emerald-500/10 rounded-bl-[2rem] flex items-center justify-center border-l border-b border-emerald-500/20">
                        <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                          ⏱️ <LiveClassCountdown scheduledTime={lc.scheduled_time} />
                        </span>
                      </div>

                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/10">
                          Upcoming Schedule
                        </span>
                        <h3 className="text-2xl font-bold text-accent-500 mt-4 mb-2 transition-colors group-hover:text-white group-hover:underline">
                          {lc.title}
                        </h3>
                        <p className="text-accent-600 text-sm leading-relaxed mb-6">
                          {lc.description || 'Schedule this workshop on your calendar. Access the meeting link once the session goes live.'}
                        </p>
                      </div>

                      <div className="border-t border-emerald-500/10 pt-4 flex items-center justify-between">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs text-accent-600 font-semibold uppercase tracking-wider">
                            ⏱️ {lc.duration || '60 Mins'}
                          </span>
                          <span
                            className="text-xs text-emerald-400 group-hover:underline font-bold flex items-center gap-1 mt-1"
                          >
                            Access Link 🔗
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-accent-600 font-bold uppercase tracking-wider">Scheduled Start</p>
                          <p className="text-xs text-emerald-400 font-bold mt-0.5">{new Date(lc.scheduled_time).toLocaleString()}</p>
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            );
          })()}

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-accent-600 mt-4 font-medium">Loading academy library...</p>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="max-w-md mx-auto text-center p-8 rounded-3xl border border-red-500/10 bg-black/40">
              <p className="text-accent-500 font-semibold mb-2">No Courses Found</p>
              <p className="text-sm text-accent-600">No academy masterclasses are available yet.</p>
            </div>
          ) : (
            /* Grid */
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto"
            >
              {filteredCourses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  className="group rounded-[2rem] border border-white/10 bg-[#020816]/45 hover:border-primary-500/40 p-6 flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-black/80 hover:-translate-y-1 backdrop-blur-xl relative overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  {/* Decorative card header gradient background cover */}
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${course.gradient || 'from-primary-500 to-accent-500'}`} />
                  
                  <div className="pt-2">
                    <div className="flex items-center justify-end mb-4">
                      <span className="text-xs font-medium text-accent-600">
                        {course.level || 'All Levels'}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-accent-500 mb-3 group-hover:text-white transition-colors">
                      {course.title}
                    </h3>
                    
                    <p className="text-accent-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {course.description}
                    </p>
                  </div>

                  <div className="border-t border-primary-500/10 pt-4 flex items-center justify-between">
                    <div className="flex gap-4 text-xs text-accent-600 font-semibold uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        {(course.lessons || []).length} Lessons
                      </span>
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {course.duration || 'Self-Paced'}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => handleOpenCourse(course)}
                      className="flex items-center gap-2 text-sm font-bold text-red-500 group-hover:text-red-400 transition-colors"
                    >
                      Start Learning
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Past Live Workshops */}
          {(() => {
            if (!liveClassesVisible && !isAdmin) return null;
            const completedLiveClasses = liveClasses.filter(lc => lc.status === 'completed');
            if (completedLiveClasses.length === 0) return null;

            return (
              <div className="max-w-6xl mx-auto mt-16 space-y-6">
                <h3 className="text-2xl font-bold text-accent-500 border-b border-primary-500/10 pb-2">
                  Past Workshops & Live Sessions
                </h3>
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                  {completedLiveClasses.map(lc => (
                    <div key={lc.id} className="rounded-3xl border border-white/10 bg-[#020816]/45 hover:border-primary-500/40 p-5 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                      <div>
                        <h4 className="font-bold text-accent-500 text-lg">{lc.title}</h4>
                        <p className="text-accent-600 text-sm mt-2 line-clamp-2 leading-relaxed">{lc.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-6 text-xs text-accent-600 font-semibold uppercase tracking-wider">
                        <span>⏱️ Completed</span>
                        <span>📅 {new Date(lc.scheduled_time).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Simulated Course Player Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center p-0 overflow-y-auto"
          >
            <div className="w-full h-full flex flex-col lg:grid lg:grid-cols-[1fr_360px] bg-[#020816]/80 backdrop-blur-xl">
              {/* Left Column: Player & Active Lesson Info */}
              <div className="flex flex-col h-full overflow-y-auto">
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#020816]/75 backdrop-blur-xl sticky top-0 z-20">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary-400">
                      Active Academy Masterclass
                    </span>
                    <h2 className="text-xl font-bold text-accent-500 line-clamp-1">{selectedCourse.title}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-500/10 hover:bg-primary-500/20 text-primary-500 transition-colors border border-primary-500/10"
                    title="Exit Lecture"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Video Window */}
                <div className="bg-[#01040f]/60 aspect-video w-full flex flex-col justify-center items-center relative overflow-hidden group select-none border-b border-primary-500/10">
                  {/* Visualizer Background */}
                  <div className="absolute inset-0 opacity-10 bg-radial-gradient flex items-center justify-center">
                    <div className={`w-96 h-96 rounded-full bg-gradient-to-tr ${selectedCourse.gradient || 'from-primary-500 to-accent-500'} blur-[80px] pointer-events-none ${isPlaying ? 'animate-pulse' : ''}`} />
                  </div>

                  {/* Playback Simulation Graphic */}
                  {activeLesson ? (
                    isPlaying ? (
                      <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                        <div className="flex items-center gap-1.5 h-16">
                          {[1.4, 2.5, 1.8, 2.8, 1.2, 2.2, 1.6, 2.6, 1.5, 2.1].map((val, idx) => (
                            <motion.span
                              key={idx}
                              animate={{ scaleY: [1, val, 1] }}
                              transition={{ duration: 0.8 + idx * 0.1, repeat: Infinity, ease: 'easeInOut' }}
                              className="w-1 bg-primary-500 origin-center rounded-full h-12"
                            />
                          ))}
                        </div>
                        <p className="text-xs text-primary-400 font-bold uppercase tracking-wider animate-pulse">Playing Video Lecture: {activeLesson.title}</p>
                      </div>
                    ) : (
                      <button
                        onClick={() => setIsPlaying(true)}
                        className="relative z-10 w-24 h-24 flex items-center justify-center rounded-full bg-primary-500 hover:bg-primary-600 text-white shadow-2xl shadow-black/80 transform hover:scale-105 active:scale-95 transition-all"
                      >
                        <svg className="w-10 h-10 ml-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    )
                  ) : (
                    <p className="text-accent-600 font-semibold relative z-10 text-center px-4">No lectures have been uploaded for this curriculum yet.</p>
                  )}

                  {/* Custom Controls Bar Overlay */}
                  {activeLesson && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between gap-4">
                      <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="text-white hover:text-red-500 transition-colors"
                      >
                        {isPlaying ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                          </svg>
                        ) : (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        )}
                      </button>

                      <div className="flex-1 h-1 bg-white/20 rounded-full relative overflow-hidden cursor-pointer group-hover:h-1.5 transition-all">
                        <div className="absolute left-0 top-0 bottom-0 bg-red-500 w-[30%]" />
                      </div>

                      <div className="text-xs font-semibold text-accent-500">
                        02:40 / {activeLesson.duration}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-white/60 hover:text-white cursor-pointer" title="Settings">⚙️</span>
                        <span className="text-white/60 hover:text-white cursor-pointer" title="Full Screen">⛶</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Lesson Info Tabs */}
                <div className="p-6 flex-1 bg-black">
                  <div className="flex gap-4 border-b border-primary-500/10 pb-3 mb-6">
                    {['about', 'resources', 'discussion'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setPlayerTab(tab)}
                        className={`text-sm font-bold uppercase tracking-wider pb-1.5 border-b-2 transition-all ${
                          playerTab === tab
                            ? 'border-red-500 text-red-500'
                            : 'border-transparent text-accent-600 hover:text-accent-500'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Tab Details */}
                  {playerTab === 'about' && (
                    <div className="space-y-4 text-accent-600 leading-relaxed">
                      {activeLesson ? (
                        <>
                          <h3 className="text-xl font-semibold text-accent-500">{activeLesson.title}</h3>
                          <p>
                            This lecture covers the strategic systems and implementations required to fully understand the topic. Make sure to download the worksheet materials from the resources tab and complete the exercises before proceeding to the next lesson.
                          </p>
                        </>
                      ) : (
                        <p>No active lecture description available.</p>
                      )}
                    </div>
                  )}

                  {playerTab === 'resources' && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-accent-500 mb-2">Lesson Attachment & Downloads:</h4>
                      {(!selectedCourse.resources || selectedCourse.resources.length === 0) ? (
                        <p className="text-xs text-accent-600 italic">No study materials have been uploaded for this course yet.</p>
                      ) : (
                        selectedCourse.resources.map((res, index) => (
                          <div key={index} className="flex items-center justify-between p-3.5 rounded-xl border border-white/10 bg-[#020816]/45 hover:border-primary-500/40 transition-all select-none backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                            <div className="flex items-center gap-3">
                              <span className="text-lg">📁</span>
                              <div>
                                <p className="text-sm text-accent-500 font-semibold">{res.name}</p>
                                <p className="text-[10px] text-accent-600">{res.size || 'Unknown size'}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDownloadResource(res)}
                              className="px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 hover:bg-primary-500/20 text-primary-400 text-xs font-bold transition-all animate-pulse"
                            >
                              Download
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {playerTab === 'discussion' && (
                    <div className="space-y-6">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-accent-500">Student Discussion Board:</h4>
                      
                      {/* Form */}
                      <form onSubmit={handlePostComment} className="flex flex-col gap-3">
                        <textarea
                          rows="3"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Ask a question or leave a review on this lecture..."
                          className="w-full glass-input placeholder-accent-600 resize-none"
                        />
                        <button type="submit" className="btn-primary py-2 px-6 text-sm font-bold rounded-full self-end">
                          Post Comment
                        </button>
                      </form>

                      {/* Comments List */}
                      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                        {(comments[selectedCourse.id] || []).map((comm) => (
                          <div key={comm.id} className="p-4 rounded-xl border border-white/10 bg-[#020816]/45 flex gap-3 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-500 to-accent-500 flex items-center justify-center text-black font-extrabold text-sm flex-shrink-0">
                              {comm.user.charAt(0)}
                            </div>
                            <div>
                              <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-semibold text-accent-500 text-sm">{comm.user}</span>
                                <span className="text-[10px] text-accent-600">({comm.role})</span>
                                <span className="text-[10px] text-accent-600 ml-2">• {comm.date}</span>
                              </div>
                              <p className="text-xs text-accent-600 leading-relaxed">{comm.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Lecture Curriculum Navigation */}
              <div className="border-t lg:border-t-0 lg:border-l border-white/10 bg-[#020816]/75 backdrop-blur-xl flex flex-col h-full overflow-y-auto">
                <div className="p-5 border-b border-white/10 bg-[#020816]/50">
                  <h3 className="text-lg font-bold text-accent-500">Course Curriculum</h3>
                  <p className="text-xs text-accent-600 mt-1">{(selectedCourse.lessons || []).length} Lectures in this curriculum</p>
                </div>

                <div className="flex-1 divide-y divide-primary-500/5">
                  {(!selectedCourse.lessons || selectedCourse.lessons.length === 0) ? (
                    <p className="text-xs text-accent-600 p-6 italic text-center">Curriculum is empty.</p>
                  ) : (
                    selectedCourse.lessons.map((lesson, index) => (
                      <button
                        key={lesson.id || index}
                        onClick={() => {
                          setActiveLesson(lesson);
                          setIsPlaying(false);
                        }}
                        className={`w-full p-4 flex items-center justify-between gap-4 text-left transition-all ${
                          activeLesson && activeLesson.id === lesson.id
                            ? 'bg-white/10 text-white border-l-4 border-primary-500 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                            : 'hover:bg-white/5 text-accent-500 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-accent-600 min-w-[1.25rem]">
                            {(index + 1).toString().padStart(2, '0')}
                          </span>
                          <span className="text-xs line-clamp-2 leading-relaxed">{lesson.title}</span>
                        </div>
                        <span className="text-[10px] text-accent-600 font-semibold uppercase">{lesson.duration}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LMS;
