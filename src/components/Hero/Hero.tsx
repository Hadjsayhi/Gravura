'use client';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/config';
import styles from './Hero.module.scss';
export default function Hero({locale}: {locale: Locale}) {
 const video=useRef<HTMLVideoElement>(null);
 const [playing,setPlaying]=useState(false);
 const [muted,setMuted]=useState(true);
 const [source,setSource]=useState('/videos/campaign-001.mp4');
 const [failed,setFailed]=useState(false);
 const el=locale==='el';
 useEffect(()=>{
 const v=video.current;
 if(!v) return;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
 if(!motion.matches&&!connection?.saveData) v.play().catch(()=>{});
 const change=()=>{if(motion.matches)v.pause();};
 motion.addEventListener('change',change);
 return ()=>motion.removeEventListener('change',change);
 },[source]);
 return <section className={styles.hero} aria-label="GRAVURA Campaign 001">
 <h1 className={styles.sr}>GRAVURA</h1>
 <video data-motion="film" ref={video} className={styles.video} src={source} poster="/images/campaign-poster.jpg" muted={muted} loop playsInline preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{if(source==='/videos/campaign-001.mp4')setSource('/videos/campaign-002.mp4');else setFailed(true);}}/>
 {failed&&<p role="status">{el?'Το βίντεο δεν είναι διαθέσιμο.':'Video unavailable.'}</p>}
 <div data-motion="soft" className={styles.bar}><span className={styles.campaign}>CAMPAIGN / 001</span><a href="#identity">{el?'ΕΞΕΡΕΥΝΗΣΗ':'SCROLL TO EXPLORE'} ↓</a><div className={styles.controls}><button type="button" disabled={failed} aria-label={playing?(el?'Παύση βίντεο':'Pause video'):(el?'Αναπαραγωγή βίντεο':'Play video')} onClick={()=>{const v=video.current;if(v){if(v.paused)v.play().catch(()=>{});else v.pause();}}}>{playing?(el?'ΠΑΥΣΗ':'PAUSE'):(el?'ΑΝΑΠΑΡΑΓΩΓΗ':'PLAY')}</button><span aria-hidden="true">/</span><button type="button" disabled={failed} aria-label={el?'Ήχος βίντεο':'Video sound'} aria-pressed={!muted} onClick={()=>setMuted(m=>!m)}>{muted?(el?'ΗΧΟΣ OFF':'SOUND OFF'):(el?'ΗΧΟΣ ON':'SOUND ON')}</button></div></div>
 </section>;
}
