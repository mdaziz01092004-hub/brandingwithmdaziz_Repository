/**
 * Reusable Animation Variants
 * Pre-configured animation patterns for consistent UX
 * Linked dynamically to Zustand UIStore configuration with Day-wise scheduling support.
 */
import { useUIStore } from '../context/store';

// Helper to get active container configuration from the store safely
const getContainerSettings = () => {
  try {
    const state = useUIStore.getState();
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()];
    
    // Get profile for today
    const profile = state[`profile_${today}`] || 'global';
    
    let duration = 0.6;
    let stagger = 0.1;
    let delay = 0.2;
    let yOffset = 30;
    let xOffset = 0;
    let ease = 'easeOut';
    let direction = 'up'; // up, down, left, right, scale, rotate, fade
    
    if (profile === 'global') {
      duration = state.animDuration !== undefined ? state.animDuration : 0.6;
      stagger = state.animStagger !== undefined ? state.animStagger : 0.1;
      delay = state.animDelay !== undefined ? state.animDelay : 0.2;
      yOffset = state.animYOffset !== undefined ? state.animYOffset : 30;
      xOffset = state.animXOffset !== undefined ? state.animXOffset : 0;
      ease = state.animType || 'easeOut';
      direction = state.animDirection || 'up';
    } else if (profile === 'cinematic') {
      duration = 1.2;
      stagger = 0.15;
      delay = 0.4;
      yOffset = 40;
      xOffset = 0;
      ease = [0.16, 1, 0.3, 1]; // easeOutExpo
      direction = 'up';
    } else if (profile === 'bouncy') {
      duration = 0.8;
      stagger = 0.08;
      delay = 0.2;
      yOffset = 0;
      xOffset = 0;
      ease = 'backOut'; // spring overshoot
      direction = 'scale';
    } else if (profile === 'rapid') {
      duration = 0.4;
      stagger = 0.04;
      delay = 0.1;
      yOffset = 0;
      xOffset = 20;
      ease = 'circOut';
      direction = 'right';
    } else if (profile === 'overshoot') {
      duration = 0.8;
      stagger = 0.1;
      delay = 0.3;
      yOffset = -30;
      xOffset = 0;
      ease = 'backOut';
      direction = 'down';
    } else if (profile === 'custom') {
      const dVal = parseFloat(state[`custom_duration_${today}`]);
      duration = !isNaN(dVal) ? dVal : 0.6;
      
      const sVal = parseFloat(state[`custom_stagger_${today}`]);
      stagger = !isNaN(sVal) ? sVal : 0.1;
      
      const dlVal = parseFloat(state[`custom_delay_${today}`]);
      delay = !isNaN(dlVal) ? dlVal : 0.2;
      
      const yVal = parseInt(state[`custom_yOffset_${today}`], 10);
      yOffset = !isNaN(yVal) ? yVal : 30;
      
      const xVal = parseInt(state[`custom_xOffset_${today}`], 10);
      xOffset = !isNaN(xVal) ? xVal : 0;
      
      ease = state[`custom_type_${today}`] || 'easeOut';
      direction = state[`custom_direction_${today}`] || 'up';
    }
    
    return { duration, stagger, delay, yOffset, xOffset, ease, direction };
  } catch (err) {
    return {
      duration: 0.6,
      stagger: 0.1,
      delay: 0.2,
      yOffset: 30,
      xOffset: 0,
      ease: 'easeOut',
      direction: 'up'
    };
  }
};

// Helper to get active text/element configuration from the store safely
const getTextSettings = () => {
  try {
    const state = useUIStore.getState();
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()];
    
    // Get profile for today
    const profile = state[`profile_${today}`] || 'global';
    
    let duration = 0.5;
    let delay = 0.0;
    let yOffset = 20;
    let xOffset = 0;
    let ease = 'easeOut';
    let direction = 'up'; // up, down, left, right, scale, rotate, fade
    
    if (profile === 'global') {
      duration = state.textAnimDuration !== undefined ? state.textAnimDuration : 0.5;
      delay = state.textAnimDelay !== undefined ? state.textAnimDelay : 0.0;
      yOffset = state.textAnimYOffset !== undefined ? state.textAnimYOffset : 20;
      xOffset = state.textAnimXOffset !== undefined ? state.textAnimXOffset : 0;
      ease = state.textAnimType || 'easeOut';
      direction = state.textAnimDirection || 'up';
    } else if (profile === 'cinematic') {
      duration = 1.0;
      delay = 0.05;
      yOffset = 30;
      xOffset = 0;
      ease = [0.16, 1, 0.3, 1]; // easeOutExpo
      direction = 'up';
    } else if (profile === 'bouncy') {
      duration = 0.7;
      delay = 0.02;
      yOffset = 0;
      xOffset = 0;
      ease = 'backOut'; // spring overshoot
      direction = 'scale';
    } else if (profile === 'rapid') {
      duration = 0.3;
      delay = 0.01;
      yOffset = 0;
      xOffset = 15;
      ease = 'circOut';
      direction = 'right';
    } else if (profile === 'overshoot') {
      duration = 0.7;
      delay = 0.02;
      yOffset = -25;
      xOffset = 0;
      ease = 'backOut';
      direction = 'down';
    } else if (profile === 'custom') {
      const dVal = parseFloat(state[`custom_text_duration_${today}`]);
      duration = !isNaN(dVal) ? dVal : 0.5;
      
      const dlVal = parseFloat(state[`custom_text_delay_${today}`]);
      delay = !isNaN(dlVal) ? dlVal : 0.0;
      
      const yVal = parseInt(state[`custom_text_yOffset_${today}`], 10);
      yOffset = !isNaN(yVal) ? yVal : 20;
      
      const xVal = parseInt(state[`custom_text_xOffset_${today}`], 10);
      xOffset = !isNaN(xVal) ? xVal : 0;
      
      ease = state[`custom_text_type_${today}`] || 'easeOut';
      direction = state[`custom_text_direction_${today}`] || 'up';
    }
    
    return { duration, delay, yOffset, xOffset, ease, direction };
  } catch (err) {
    return {
      duration: 0.5,
      delay: 0.0,
      yOffset: 20,
      xOffset: 0,
      ease: 'easeOut',
      direction: 'up'
    };
  }
};

export const containerVariants = {
  get hidden() { return { opacity: 0 }; },
  get visible() {
    const s = getContainerSettings();
    return {
      opacity: 1,
      transition: {
        staggerChildren: s.stagger,
        delayChildren: s.delay
      }
    };
  }
};

export const itemVariants = {
  get hidden() {
    const s = getTextSettings();
    const hiddenState = { opacity: 0 };
    if (s.direction === 'up') hiddenState.y = s.yOffset;
    else if (s.direction === 'down') hiddenState.y = -s.yOffset;
    else if (s.direction === 'left') hiddenState.x = s.xOffset || s.yOffset;
    else if (s.direction === 'right') hiddenState.x = -(s.xOffset || s.yOffset);
    else if (s.direction === 'scale') hiddenState.scale = 0.9;
    else if (s.direction === 'rotate') hiddenState.rotate = -10;
    return hiddenState;
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const cardVariants = {
  get hidden() {
    const s = getContainerSettings();
    const hiddenState = { opacity: 0 };
    if (s.direction === 'up') hiddenState.y = s.yOffset;
    else if (s.direction === 'down') hiddenState.y = -s.yOffset;
    else if (s.direction === 'left') hiddenState.x = s.xOffset || s.yOffset;
    else if (s.direction === 'right') hiddenState.x = -(s.xOffset || s.yOffset);
    else if (s.direction === 'scale') hiddenState.scale = 0.9;
    else if (s.direction === 'rotate') hiddenState.rotate = -10;
    return hiddenState;
  },
  get visible() {
    const s = getContainerSettings();
    return {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        staggerChildren: s.stagger,
        delayChildren: s.delay + 0.3
      }
    };
  }
};

export const fadeInUpVariants = {
  get hidden() {
    const s = getTextSettings();
    return { opacity: 0, y: s.yOffset };
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      y: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const fadeInDownVariants = {
  get hidden() {
    const s = getTextSettings();
    return { opacity: 0, y: -s.yOffset };
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      y: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const fadeInLeftVariants = {
  get hidden() {
    const s = getTextSettings();
    return { opacity: 0, x: -(s.xOffset || s.yOffset) };
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      x: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const fadeInRightVariants = {
  get hidden() {
    const s = getTextSettings();
    return { opacity: 0, x: s.xOffset || s.yOffset };
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      x: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const scaleInVariants = {
  get hidden() {
    return { opacity: 0, scale: 0.9 };
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      scale: 1,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const rotateInVariants = {
  get hidden() {
    return { opacity: 0, rotate: -10 };
  },
  get visible() {
    const s = getTextSettings();
    return {
      opacity: 1,
      rotate: 0,
      transition: {
        duration: s.duration,
        ease: s.ease,
        delay: s.delay
      }
    };
  }
};

export const hoverScaleVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  tap: {
    scale: 0.95,
  },
};

export const buttonHoverVariants = {
  initial: { y: 0 },
  hover: {
    y: -2,
    boxShadow: '0 10px 25px rgba(0, 102, 255, 0.2)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  tap: {
    y: 0,
  },
};

export const slideUpVariants = {
  hidden: {
    opacity: 0,
    y: 100,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.320, 1],
    },
  },
};

export const floatingVariants = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10],
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
    },
  },
};

export const pulseVariants = {
  initial: { scale: 1, opacity: 0.5 },
  animate: {
    scale: 1.1,
    opacity: 1,
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
    },
  },
};

export const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.23, 1, 0.320, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
    },
  },
};

export const tabContentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
    },
  },
};

export default {
  containerVariants,
  itemVariants,
  cardVariants,
  fadeInUpVariants,
  fadeInDownVariants,
  fadeInLeftVariants,
  fadeInRightVariants,
  scaleInVariants,
  rotateInVariants,
  hoverScaleVariants,
  buttonHoverVariants,
  slideUpVariants,
  floatingVariants,
  pulseVariants,
  pageVariants,
  tabContentVariants,
};
