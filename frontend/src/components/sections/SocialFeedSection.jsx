import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../../hooks/useAnimation';
import { containerVariants, itemVariants } from '../../utils/animations';
import { settingsApi } from '../../services/api.js';

const getInstagramEmbedUrl = (url) => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('instagram.com')) return null;
    let pathname = parsed.pathname;
    if (!pathname.endsWith('/')) pathname += '/';
    return `https://www.instagram.com${pathname}embed`;
  } catch {
    return null;
  }
};

const getFacebookPageUrl = (url) => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('facebook.com')) return null;
    return `https://www.facebook.com${parsed.pathname}${parsed.search}`;
  } catch {
    return null;
  }
};

const SocialFeedSection = () => {
  const { ref, inView } = useInViewAnimation();
  const [instagramError, setInstagramError] = useState(false);
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [loadingUrl, setLoadingUrl] = useState(true);
  const instagramPostUrl = instagramUrl || 'https://www.instagram.com/p/CgV6Gv1oH8s/';
  const instagramEmbedUrl = getInstagramEmbedUrl(instagramUrl) || 'https://www.instagram.com/p/CgV6Gv1oH8s/embed';
  const facebookPageUrl = getFacebookPageUrl(facebookUrl) || 'https://www.facebook.com/YourPageName';

  useEffect(() => {
    const loadFacebookSdk = () => {
      if (document.getElementById('facebook-jssdk')) return;
      const script = document.createElement('script');
      script.id = 'facebook-jssdk';
      script.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v14.0';
      script.async = true;
      document.body.appendChild(script);
    };

    const processInstagramEmbeds = () => {
      if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
        window.instgrm.Embeds.process();
      }
    };

    const loadInstagramSdk = () => {
      if (document.getElementById('instagram-embed-script')) return;
      const script = document.createElement('script');
      script.id = 'instagram-embed-script';
      script.async = true;
      script.defer = true;
      script.src = 'https://www.instagram.com/embed.js';
      script.onerror = () => setInstagramError(true);
      document.body.appendChild(script);
      script.onload = () => {
        if (!processInstagramEmbeds()) {
          setTimeout(() => {
            if (!window.instgrm?.Embeds?.process) {
              setInstagramError(true);
            }
          }, 2500);
        }
      };
    };

    loadFacebookSdk();
    loadInstagramSdk();

    if (window.FB && window.FB.XFBML) {
      window.FB.XFBML.parse();
    }
    processInstagramEmbeds();
  }, []);

  useEffect(() => {
    if (window.FB && window.FB.XFBML) {
      window.FB.XFBML.parse();
    }
  }, [facebookUrl]);

  useEffect(() => {
    const fetchSocialUrls = async () => {
      setLoadingUrl(true);
      try {
        const instagramResponse = await settingsApi.get('instagramPostUrl');
        setInstagramUrl(instagramResponse.data?.data?.setting_value || '');
      } catch (err) {
        if (err.response?.status !== 404) {
          console.error('Failed to load Instagram URL setting:', err.response?.data?.message || err.message);
        }
      }

      try {
        const facebookResponse = await settingsApi.get('facebookPageUrl');
        setFacebookUrl(facebookResponse.data?.data?.setting_value || '');
      } catch (err) {
        if (err.response?.status !== 404) {
          console.error('Failed to load Facebook URL setting:', err.response?.data?.message || err.message);
        }
      } finally {
        setLoadingUrl(false);
      }
    };

    fetchSocialUrls();
  }, []);

  return (
    <section ref={ref} className="py-20 md:py-32 bg-transparent text-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-12"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Social <span className="text-gradient">Feeds</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle mx-auto max-w-2xl text-gray-300">
            Display your Facebook page and Instagram post side by side in a polished social feed panel.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap justify-center gap-8"
        >
          <div className="w-full max-w-[548px] h-[700px] rounded-[40px] border border-white/10 bg-[#020816]/45 backdrop-blur-xl p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="mb-6">
              <h3 className="text-3xl font-semibold text-white">Facebook</h3>
            </div>
            <div className="h-[calc(100%-60px)] overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md">
              <div className="fb-page h-full overflow-hidden"
                data-href={facebookPageUrl}
                data-tabs="timeline"
                data-width="500"
                data-height="640"
                data-small-header="false"
                data-adapt-container-width="true"
                data-hide-cover="false"
                data-show-facepile="true"
              >
                <blockquote cite={facebookPageUrl} className="fb-xfbml-parse-ignore">
                  <a href={facebookPageUrl}>Facebook Page</a>
                </blockquote>
              </div>
            </div>
          </div>

          <div className="w-full max-w-[548px] h-[700px] rounded-[40px] border border-white/10 bg-[#020816]/45 backdrop-blur-xl p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="mb-6">
              <h3 className="text-3xl font-semibold text-white">Instagram</h3>
            </div>
            <div className="h-[calc(100%-60px)] overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md">
              {instagramError ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[28px] border border-white/10 bg-white/5 p-6 text-center text-sm text-gray-300 backdrop-blur-md">
                  <p className="mb-4 text-lg font-semibold text-red-400">Instagram load failed</p>
                  <p className="mb-4">Please verify your Instagram post URL is public and correct.</p>
                  <a href={instagramPostUrl} target="_blank" rel="noreferrer" className="rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600">
                    Open Instagram Post
                  </a>
                </div>
              ) : (
                <iframe
                  title="Instagram Post"
                  src={instagramEmbedUrl}
                  className="h-full w-full rounded-[28px] border border-white/10 bg-transparent"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialFeedSection;
