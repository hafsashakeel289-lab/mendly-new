'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

export function registerGsapPlugins() {
  if (registered || typeof window === 'undefined') {
    return;
  }
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, Flip);
  registered = true;
}

export { gsap, useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, Flip };
