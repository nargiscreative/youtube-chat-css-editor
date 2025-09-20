import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import AppHeader from '@/components/AppHeader';
import SplitLayout from '@/components/SplitLayout';
import CSSEditor from '@/components/CSSEditor';
import ChatPreview from '@/components/ChatPreview';
import YouTubeSetup from '@/components/YouTubeSetup';
import { getSampleMessages, getTestMessageVariety } from '@/data/sampleChatData';
import type { ChatMessage } from '@/components/ChatPreview';

// Complete CSS from the user's uploaded file
const DEFAULT_CSS = `/*
All rights reserved.
Do not redistribute or edit without obtaining explicit permission
Last updated 23 MAY 2025
*/

@import url('https://fonts.googleapis.com/css2?family=Marcellus+SC&display=swap');

:root {
  --white: #FFFFFF;

  --black: #14122A;
  --gold: #EFD276;
  --gold-gradient: linear-gradient(to right, #E2A65E, #FBEB8B, #E2A65E);

  --purple: #9894E8;
  --purple-gradient: linear-gradient(to bottom, #AFADFF, #6E6BBA);

  --darkblue-gradient: linear-gradient(to right, #0E1C69, #3362D4);

  --blue: #B3C4F2;
  --blue-gradient: linear-gradient(to right, #8CA5D8, #B5C5EF, #8CA5D8);
  --alert-gradient: linear-gradient(to right, #7E93CE, #D7E3F7, #7E93CE);

  --emotesize: 2em;

  --alignment: column;

  --font: Marcellus SC;
  --widgetWidth: 100px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

img {
  vertical-align: middle;
  background-repeat: no-repeat;
  background-size: contain;
  object-fit: contain;
}

#contents.yt-live-chat-item-list-renderer {
  font-family: var(--font) !important;
  font-size: 24px !important;
  line-height: 1em;
  color: var(--white) !important;
  font-weight: 400;
  
  word-wrap: break-word;
  word-break: break-word;
  
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: block;
}

#items.yt-live-chat-item-list-renderer {
  height: 100%;
  padding: 20px 30px !important;

  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

yt-live-chat-text-message-renderer {
  margin-top: -25px;
  margin-bottom: -10px;
}



/* --- M E S S A G E S --- */

yt-live-chat-text-message-renderer #content {
  position: relative;
  padding: 25px 50px 15px 50px;
  margin: 45px 35px 20px 35px;
  contain: unset;
  border-radius: 0 0 22px 22px;
  background: var(--darkblue-gradient);
  border: 2px solid var(--blue);
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  font-weight: 700 !important;
  font-size: 19px !important;
  line-height: 1em;
  width: calc(100% - 188px * 2);
  display: flex !important;
  justify-content: center;
  align-items: center;
  margin: 0 !important;
  background: var(--blue-gradient);
  margin: 0 189px !important;
  height: 22px !important;
  padding: 0 20px !important;
  clip-path: polygon(10.5px 0%, calc(100% - 10.5px) 0%, 100% 50%, calc(100% - 10.5px) 100%, 10.5px 100%, 0% 50%);
  position: absolute;
  top: -11px;
  left: 0;
}

yt-live-chat-text-message-renderer #author-name {
  color: var(--black) !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#message, .yt-spec-button-shape-next--mono.yt-spec-button-shape-next--tonal  {
  font-weight: 400 !important;
  font-size: 24px !important;
  letter-spacing: -0.03em;
  line-height: 0.6em !important;
  color: var(--white) !important;
}

#message img {
  height: var(--emotesize);
  max-width: var(--widgetWidth);
}

yt-live-chat-text-message-renderer #content::before {
  content: '';

  position: absolute;
  top: -12px;
  left: -11px;
  width: calc(100% + 11px * 2);
  z-index: 2;
  
  min-height: 52px;
  min-width: 391px;
  border-image-slice: 52 194 0 194 fill;
  border-image-width: 52px 194px 0px 194px;
  border-image-repeat: stretch stretch;
  border-image-source: url("data:image/svg+xml,%3Csvg width='391' height='52' viewBox='0 0 391 52' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cmask id='path-1-outside-1_284_302' maskUnits='userSpaceOnUse' x='2.03515' y='4.5' width='116' height='33' fill='black'%3E%3Crect fill='white' x='2.03515' y='4.5' width='116' height='33'/%3E%3Cpath d='M4.03515 6.25L6.18945 6.25L6.60937 6.25586C7.51784 6.28373 8.41591 6.43591 9.27734 7.15918L9.47461 7.33691C10.4267 8.24212 10.716 9.2496 10.7734 10.3584L10.7852 10.8398L10.7852 12L116.034 12L116.034 13.5L10.7852 13.5L10.7852 35.5L9.28516 35.5L9.28516 13.5L8.625 13.5L8.14355 13.4883C7.03483 13.4309 6.02723 13.1414 5.12207 12.1895L4.94433 11.9922C4.22114 11.1308 4.06888 10.2327 4.04101 9.32422L4.03516 8.9043L4.03515 6.25ZM5.53516 8.9043L5.54004 9.27148C5.56307 10.029 5.67787 10.5403 6.10449 11.041L6.20898 11.1562C6.76305 11.739 7.35536 11.9481 8.23144 11.9912L8.625 12L9.28516 12L9.28516 10.8398L9.27637 10.4463C9.23325 9.57015 9.0241 8.97791 8.44141 8.42383L8.32617 8.31934C7.82542 7.89264 7.31424 7.77791 6.55664 7.75488L6.18945 7.75L5.53516 7.75L5.53516 8.9043Z'/%3E%3C/mask%3E%3Cpath d='M4.03515 6.25L6.18945 6.25L6.60937 6.25586C7.51784 6.28373 8.41591 6.43591 9.27734 7.15918L9.47461 7.33691C10.4267 8.24212 10.716 9.2496 10.7734 10.3584L10.7852 10.8398L10.7852 12L116.034 12L116.034 13.5L10.7852 13.5L10.7852 35.5L9.28516 35.5L9.28516 13.5L8.625 13.5L8.14355 13.4883C7.03483 13.4309 6.02723 13.1414 5.12207 12.1895L4.94433 11.9922C4.22114 11.1308 4.06888 10.2327 4.04101 9.32422L4.03516 8.9043L4.03515 6.25ZM5.53516 8.9043L5.54004 9.27148C5.56307 10.029 5.67787 10.5403 6.10449 11.041L6.20898 11.1562C6.76305 11.739 7.35536 11.9481 8.23144 11.9912L8.625 12L9.28516 12L9.28516 10.8398L9.27637 10.4463C9.23325 9.57015 9.0241 8.97791 8.44141 8.42383L8.32617 8.31934C7.82542 7.89264 7.31424 7.77791 6.55664 7.75488L6.18945 7.75L5.53516 7.75L5.53516 8.9043Z' fill='%2313122B'/%3E%3Cpath d='M4.03515 6.25L4.03515 4.5L2.28515 4.5L2.28515 6.25L4.03515 6.25ZM6.18945 6.25L6.18945 4.5L6.18945 6.25ZM6.60937 6.25586L6.60254 4.25598L6.61621 8.25574L6.60937 6.25586ZM116.034 12L116.034 10.25H117.784V12H116.034ZM116.034 13.5H117.784V15.25H116.034V13.5ZM9.28516 35.5V37.25H10.7852V35.5H9.28516ZM5.53516 8.9043L5.53516 7.1543H3.78516V8.9043H5.53516ZM5.54004 9.27148L3.54066 9.35289L7.53942 9.18007L5.54004 9.27148ZM9.28516 12V10.25H7.53516V12H9.28516ZM9.28516 10.8398H7.53516V10.8398H9.28516ZM9.27637 10.4463L11.2758 10.5277L7.27694 10.365L9.27637 10.4463ZM5.53516 7.75H3.78516V9.5H5.53516V7.75ZM6.18945 8.5L6.18945 7.75V6L6.18945 8.5ZM6.60254 4.25598C6.09985 4.22445 5.60072 4.25 6.18945 4.5V8C6.77818 8.25 7.93583 8.28373 6.61621 8.25574L6.60254 4.25598ZM6.18945 6.25L4.03515 6.25V10.25L6.18945 10.25V6.25ZM6.24933 5.15503C6.91992 5.36856 7.58065 5.59375 9.27734 7.15918L12.2773 11.1592C13.9741 12.7246 15.1157 13.0431 16.6063 13.3157L16.6234 5.31832C15.1327 5.04568 13.2959 4.50417 11.4673 3.14111L6.24933 5.15503ZM9.47461 7.33691L9.27734 7.15918L12.2773 11.1592L9.47461 7.33691ZM10.7734 10.3584C10.716 9.2496 10.4267 8.24212 9.47461 7.33691L9.47461 7.33691C10.4267 8.24212 10.716 9.2496 10.7734 10.3584ZM10.7852 10.8398L10.7734 10.3584L10.7734 10.3584L10.7852 10.8398ZM117.784 12L10.7852 12V10.25L117.784 10.25V12ZM117.784 13.5V12H114.284V13.5H117.784ZM10.7852 15.25L117.784 15.25V11.75L10.7852 11.75V15.25ZM10.7852 13.5L10.7852 35.5H7.53516L7.53516 13.5H10.7852ZM10.7852 37.25H9.28516V33.75H10.7852V37.25ZM7.53516 13.5L7.53516 35.5H10.7852L10.7852 13.5L7.53516 13.5ZM8.625 11.75L7.53516 11.75V15.25L8.625 15.25V11.75ZM8.14355 15.4881L8.625 15.5V11.5L8.14355 11.4885L8.14355 15.4881ZM5.12207 12.1895C6.02723 13.1414 7.03483 13.4309 8.14355 13.4883L8.14355 11.4885C7.03483 11.4309 6.02723 11.1414 5.12207 12.1895ZM4.94433 11.9922L5.12207 12.1895L5.12207 12.1895L4.94433 11.9922ZM4.04101 9.32422C4.06888 10.2327 4.22114 11.1308 4.94433 11.9922L4.94433 11.9922C4.22114 11.1308 4.06888 10.2327 4.04101 9.32422ZM4.03516 8.9043L4.04101 9.32422L4.04101 9.32422L4.03516 8.9043ZM2.28515 6.25L4.03515 6.25V8L2.28515 8V6.25ZM3.78516 8.9043L3.78516 6.25H5.53516V8.9043H3.78516ZM7.53942 9.18007C7.23648 9.55869 7.18516 10.029 5.54004 9.27148L5.54004 9.27148C3.89493 8.51386 3.84361 9.50131 7.53942 9.18007ZM6.10449 11.041C5.67787 10.5403 5.56307 10.029 5.54004 9.27148L7.53942 9.18007C7.56245 9.55869 7.67725 10.5403 6.10449 11.041ZM6.20898 11.1562L6.10449 11.041L6.10449 11.041L6.20898 11.1562ZM8.23144 11.9912C7.35536 11.9481 6.76305 11.739 6.20898 11.1562L6.20898 11.1562C6.76305 11.739 7.35536 11.9481 8.23144 11.9912ZM8.625 10.25L8.23144 10.2412V13.7412L8.625 13.75L8.625 10.25ZM7.53516 12L7.53516 10.8398H10.7852V12H7.53516ZM7.53516 10.8398L7.53516 10.8398H10.7852V10.8398H7.53516ZM7.27694 10.365C7.53516 10.3698 7.73516 10.5703 9.27637 10.4463L11.2758 10.5277C12.8169 10.4037 13.0169 10.6042 7.27694 10.365ZM8.44141 8.42383C9.0241 8.97791 9.23325 9.57015 9.27637 10.4463L7.27694 10.365C7.23382 10.5703 9.0241 8.97791 8.44141 8.42383ZM8.32617 8.31934L8.44141 8.42383L8.44141 8.42383L8.32617 8.31934ZM6.55664 7.75488C7.31424 7.77791 7.82542 7.89264 8.32617 8.31934L8.32617 8.31934C7.82542 7.89264 7.31424 7.77791 6.55664 7.75488ZM6.18945 9.5L6.55664 9.50488V5.00488L6.18945 5V9.5ZM3.78516 7.75L3.78516 8.9043H7.28516V7.75H3.78516ZM3.78516 8.9043L5.53516 8.9043V5.1543L3.78516 5.1543V8.9043Z' fill='%2313122B'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M388.5 6.5V45.5H197.5V52H391V0H194V6.5H388.5Z' fill='%23B4C4F1'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M6.66 7.00002C6.24 7.00002 5.89 7.30002 5.84 7.71002C5.8 8.14002 6.08 8.52002 6.51 8.57002L6.85 8.60002H194V45.5H6.66V10.73C6.66 10.31 6.35 9.96002 5.95 9.92002C5.52 9.87002 5.16 10.16 5.11 10.59L5.11 10.73V45.5V46.5C5.11 46.97 5.44 47.34 5.89 47.42L6.1 47.44H194.76C195.19 47.44 195.54 47.15 195.59 46.73L195.62 46.5V8.10002C195.62 7.73002 195.37 7.40002 195.01 7.33002L194.76 7.31002H6.85L6.66 7.00002Z' fill='%2313122B'/%3E%3C/svg%3E");
}

yt-live-chat-text-message-renderer #content::after {
  content: '';

  position: absolute;
  bottom: -4px;
  left: -3px;
  width: calc(100% + 3px * 2);
  z-index: 2;
  
  min-height: 35px;
  min-width: 91px;
  border-image-slice: 35 45 0 45 fill;
  border-image-width: 35px 45px 0px 45px;
  border-image-repeat: stretch stretch;
  border-image-source:  url("data:image/svg+xml,%3Csvg width='91' height='35' viewBox='0 0 91 35' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cmask id='path-1-outside-1_284_387' maskUnits='userSpaceOnUse' x='2.03515' y='6.48535' width='23' height='27' fill='black'%3E%3Crect fill='white' x='2.03515' y='6.48535' width='23' height='27'/%3E%3Cpath d='M6.18945 31.5557L6.60937 31.5508C7.51785 31.5229 8.4159 31.3698 9.27734 30.6465L9.47461 30.4697C10.4267 29.5645 10.716 28.5561 10.7734 27.4473L10.7852 26.9658L10.7852 25.8057L23 25.8057L23 24.3057L10.7852 24.3057L10.7852 8.48535L9.28516 8.48535L9.28515 24.3057L8.625 24.3057L8.14355 24.3174C7.03483 24.3748 6.02625 24.6642 5.12109 25.6162L4.94433 25.8135C4.22114 26.6749 4.06888 27.573 4.04101 28.4814L4.03515 28.9014L4.03515 31.5557L6.18945 31.5557ZM5.53515 28.9014L5.54004 28.5342C5.56307 27.7766 5.67787 27.2654 6.10449 26.7646L6.20801 26.6494C6.76208 26.0667 7.35535 25.8576 8.23144 25.8145L8.625 25.8057L9.28515 25.8057L9.28515 26.9658L9.27636 27.3594C9.23325 28.2356 9.02419 28.8287 8.4414 29.3828L8.32617 29.4863C7.82542 29.913 7.31423 30.0278 6.55664 30.0508L6.18945 30.0557L5.53515 30.0557L5.53515 28.9014Z'/%3E%3C/mask%3E%3Cpath d='M6.18945 31.5557L6.60937 31.5508C7.51785 31.5229 8.4159 31.3698 9.27734 30.6465L9.47461 30.4697C10.4267 29.5645 10.716 28.5561 10.7734 27.4473L10.7852 26.9658L10.7852 25.8057L23 25.8057L23 24.3057L10.7852 24.3057L10.7852 8.48535L9.28516 8.48535L9.28515 24.3057L8.625 24.3057L8.14355 24.3174C7.03483 24.3748 6.02625 24.6642 5.12109 25.6162L4.94433 25.8135C4.22114 26.6749 4.06888 27.573 4.04101 28.4814L4.03515 28.9014L4.03515 31.5557L6.18945 31.5557ZM5.53515 28.9014L5.54004 28.5342C5.56307 27.7766 5.67787 27.2654 6.10449 26.7646L6.20801 26.6494C6.76208 26.0667 7.35535 25.8576 8.23144 25.8145L8.625 25.8057L9.28515 25.8057L9.28515 26.9658L9.27636 27.3594C9.23325 28.2356 9.02419 28.8287 8.4414 29.3828L8.32617 29.4863C7.82542 29.913 7.31423 30.0278 6.55664 30.0508L6.18945 30.0557L5.53515 30.0557L5.53515 28.9014Z' fill='%2313122B'/%3E%3Cpath d='M6.18945 31.5557L6.18945 33.3057L8.18945 33.3057L8.18945 31.5557L6.18945 31.5557ZM6.60937 31.5508L6.61637 29.8009L6.60238 33.5507L6.60937 31.5508ZM23 25.8057L23 24.0557L21.25 24.0557L21.25 25.8057L23 25.8057ZM23 24.3057L24.75 24.3057L24.75 22.5557L23 22.5557L23 24.3057ZM9.28516 8.48535L9.28516 6.73535L7.53516 6.73535L7.53516 8.48535L9.28516 8.48535ZM5.53515 28.9014L3.78515 28.9014L3.78515 30.6514L5.53515 30.6514L5.53515 28.9014ZM5.54004 28.5342L7.53897 28.4525L3.54112 28.6159L5.54004 28.5342ZM9.28515 25.8057L9.28515 24.0557L7.53515 24.0557L7.53515 25.8057L9.28515 25.8057ZM9.28515 26.9658L7.53515 26.9658L7.53515 26.9658L9.28515 26.9658ZM9.27636 27.3594L7.27689 27.2781L11.2758 27.4407L9.27636 27.3594ZM5.53515 30.0557L3.78515 30.0557L3.78515 31.8057L5.53515 31.8057L5.53515 30.0557ZM6.18945 30.0557L6.18945 31.8057L6.18945 30.0557ZM6.18945 29.8057L4.43945 29.8057L4.43945 33.3057L6.18945 33.3057L6.18945 29.8057ZM6.61637 29.8009C6.10967 29.8294 5.60625 29.8557 6.18945 29.8057L6.18945 33.3057C6.77265 33.2557 7.92603 33.2229 6.60238 33.5507L6.61637 29.8009ZM9.27734 30.6465C8.4159 31.3698 7.51785 31.5229 6.60937 31.5508L6.60238 33.5507C7.51785 33.5229 8.4159 31.3698 9.27734 30.6465ZM9.47461 30.4697L9.27734 30.6465L9.27734 30.6465L9.47461 30.4697ZM10.7734 27.4473C10.716 28.5561 10.4267 29.5645 9.47461 30.4697L9.47461 30.4697C10.4267 29.5645 10.716 28.5561 10.7734 27.4473ZM10.7852 26.9658L10.7734 27.4473L10.7734 27.4473L10.7852 26.9658ZM21.25 25.8057L10.7852 25.8057L10.7852 27.5557L21.25 27.5557L21.25 25.8057ZM21.25 24.3057L21.25 25.8057L24.75 25.8057L24.75 24.3057L21.25 24.3057ZM10.7852 22.5557L23 22.5557L23 26.0557L10.7852 26.0557L10.7852 22.5557ZM10.7852 24.3057L10.7852 8.48535L7.53516 8.48535L7.53516 24.3057L10.7852 24.3057ZM7.53516 8.48535L7.53516 6.73535L10.7852 6.73535L10.7852 8.48535L7.53516 8.48535ZM7.53515 24.3057L7.53515 8.48535L10.7852 8.48535L10.7852 24.3057L7.53515 24.3057ZM8.625 22.5557L7.53515 22.5557L7.53515 26.0557L8.625 26.0557L8.625 22.5557ZM8.14355 26.3172L8.625 26.3057L8.625 22.3057L8.14355 22.3176L8.14355 26.3172ZM5.12109 25.6162C6.02625 24.6642 7.03483 24.3748 8.14355 24.3174L8.14355 22.3176C7.03483 22.3748 6.02625 24.6642 5.12109 25.6162ZM4.94433 25.8135L5.12109 25.6162L5.12109 25.6162L4.94433 25.8135ZM4.04101 28.4814C4.06888 27.573 4.22114 26.6749 4.94433 25.8135L4.94433 25.8135C4.22114 26.6749 4.06888 27.573 4.04101 28.4814ZM4.03515 28.9014L4.04101 28.4814L4.04101 28.4814L4.03515 28.9014ZM4.43945 31.5557L4.43945 28.9014L7.63485 28.9014L7.63485 31.5557L4.43945 31.5557ZM3.78515 28.9014L3.78515 31.5557L7.28515 31.5557L7.28515 28.9014L3.78515 28.9014ZM3.54112 28.6159C3.84407 28.2547 3.90515 27.7766 5.54004 28.5342L5.54004 28.5342C7.17494 29.2918 7.23602 28.2547 3.54112 28.6159ZM6.10449 26.7646C5.67787 27.2654 5.56307 27.7766 5.54004 28.5342L7.53897 28.4525C7.56201 28.2547 5.67787 27.2654 6.10449 26.7646ZM6.20801 26.6494L6.10449 26.7646L6.10449 26.7646L6.20801 26.6494ZM8.23144 25.8145C7.35535 25.8576 6.76208 26.0667 6.20801 26.6494L6.20801 26.6494C6.76208 26.0667 7.35535 25.8576 8.23144 25.8145ZM8.625 27.5557L8.23144 27.5645L8.23144 23.8145L8.625 23.8057L8.625 27.5557ZM7.53515 25.8057L7.53515 26.9658L11.0352 26.9658L11.0352 25.8057L7.53515 25.8057ZM7.53515 26.9658L7.53515 26.9658L11.0352 26.9658L11.0352 26.9658L7.53515 26.9658ZM11.2758 27.4407C11.0352 27.4458 11.0352 27.4458 9.27636 27.3594L7.27689 27.2781C5.51808 27.1917 5.51808 27.1917 11.2758 27.4407ZM8.4414 29.3828C9.02419 28.8287 9.23325 28.2356 9.27636 27.3594L7.27689 27.2781C7.23378 28.2356 9.02419 28.8287 8.4414 29.3828ZM8.32617 29.4863L8.4414 29.3828L8.4414 29.3828L8.32617 29.4863ZM6.55664 30.0508C7.31423 30.0278 7.82542 29.913 8.32617 29.4863L8.32617 29.4863C7.82542 29.913 7.31423 30.0278 6.55664 30.0508ZM6.18945 28.3057L6.55664 28.3508L6.55664 31.8508L6.18945 31.8057L6.18945 28.3057ZM3.78515 30.0557L3.78515 28.9014L7.28515 28.9014L7.28515 30.0557L3.78515 30.0557ZM3.78515 30.0557L5.53515 30.0557L5.53515 28.1514L3.78515 28.1514L3.78515 30.0557Z' fill='%2313122B'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M88.5 6.49976V33.5H46V35H91V0H43V6.49976H88.5Z' fill='%23B4C4F1'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M6.66 7.00002C6.24 7.00002 5.89 7.30002 5.84 7.71002C5.8 8.14002 6.08 8.52002 6.51 8.57002L6.85 8.60002H43V33.5H6.66V10.73C6.66 10.31 6.35 9.96002 5.95 9.92002C5.52 9.87002 5.16 10.16 5.11 10.59L5.11 10.73V33.5V34.5C5.11 34.97 5.44 35.34 5.89 35.42L6.1 35.44H43.76C44.19 35.44 44.54 35.15 44.59 34.73L44.62 34.5V8.10002C44.62 7.73002 44.37 7.40002 44.01 7.33002L43.76 7.31002H6.85L6.66 7.00002Z' fill='%2313122B'/%3E%3C/svg%3E");
}

#message::before {
  content: '';

  position: absolute;
  bottom: -18px;
  left: 0px;
  z-index: 3;

  height: 35px;
  width: 100%;
  
  background-repeat: no-repeat;
  background-position: center;
  background-size: 35px;
  background-image: url("data:image/png;base64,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");
}



/* --- R O L E S --- */

yt-live-chat-text-message-renderer[author-type="member"] #content {
  background: var(--gold) !important;
  border-color: var(--black);
}

yt-live-chat-text-message-renderer[author-type="member"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="member"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="member"] #message {
  color: var(--black) !important;
}

yt-live-chat-author-badge-renderer #image, yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-badge-renderer[type="member"] {
  display: none !important;
}

/* --- M O D E R A T O R S --- */

yt-live-chat-text-message-renderer[author-type="moderator"] #content {
  background: var(--purple-gradient) !important;
  border-color: var(--purple);
}

yt-live-chat-text-message-renderer[author-type="moderator"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #author-name {
  color: var(--purple) !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #message {
  color: var(--white) !important;
}

/* --- O W N E R S --- */

yt-live-chat-text-message-renderer[author-type="owner"] #content {
  background: var(--gold-gradient) !important;
  border-color: var(--gold);
}

yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="owner"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="owner"] #message {
  color: var(--black) !important;
}

/* --- MEMBERSHIP ALERTS --- */

yt-live-chat-text-message-renderer[author-type="membership-alert"] #content {
  background: var(--alert-gradient) !important;
  border-color: var(--blue);
}

yt-live-chat-text-message-renderer[author-type="membership-alert"] yt-live-chat-author-chip {
  background: var(--blue-gradient) !important;
}

yt-live-chat-text-message-renderer[author-type="membership-alert"] #author-name {
  color: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="membership-alert"] #message {
  color: var(--black) !important;
}

/* --- TIP ALERTS --- */

yt-live-chat-text-message-renderer[author-type="tip-alert"] #content {
  background: var(--gold-gradient) !important;
  border-color: var(--gold);
}

yt-live-chat-text-message-renderer[author-type="tip-alert"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="tip-alert"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="tip-alert"] #message {
  color: var(--black) !important;
}

/* --- YOUTUBE SPONSORSHIP/MEMBERSHIP ALERTS --- */

#card, #header.ytd-sponsorships-live-chat-header-renderer {
  color: var(--black) !important;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  font-size: 16px;
  height: 58px;
  margin: 30px 120px;
  position: relative;
  overflow: visible !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  align-items: center;
  text-align: center;
  background: none !important;
  padding: 0px !important;
}

#header.yt-live-chat-paid-message-renderer, #author-info.yt-live-chat-paid-sticker-renderer {
  display: flex;
  padding: 0 !important;
  border-radius: 0;
  overflow: visible;
  clip-path: polygon(32.5px 0%, calc(100% - 32.5px) 0%, 100% 50%, calc(100% - 32.5px) 100%, 32.5px 100%, 0% 50%);
  background: var(--alert-gradient) !important;
  height: 100%;
  width: 100%;
  padding: 10px 75px !important;
  height: 57px;
  max-height: 57px !important;
}

#purchase-amount-column, yt-live-chat-membership-item-renderer yt-live-chat-author-chip, yt-live-chat-author-chip.ytd-sponsorships-live-chat-header-renderer, yt-live-chat-paid-sticker-renderer #price-column, yt-live-chat-paid-sticker-renderer:not([dashboard-money-feed]) #purchase-amount-chip.yt-live-chat-paid-sticker-renderer {
  letter-spacing: 0.24em !important;
  font-size: 11px !important;
  color: var(--black) !important;
  font-weight: 400 !important;
  white-space: nowrap;
  text-overflow: ellipsis;
  width: calc(100% - 0px);
  z-index: 1;
  font-weight: 700 !important;
  line-height: 1em !important;
  align-content: flex-end !important;
  display: block !important;
  padding: 0 !important;
  height: 10px !important;
}

yt-formatted-string::before {
  content: 'tipped';
  padding-right: 4px;
}

yt-live-chat-membership-item-renderer #author-name, ytd-sponsorships-live-chat-gift-purchase-announcement-renderer #author-name, yt-live-chat-paid-sticker-renderer #purchase-amount-chip {
  color: var(--black) !important;
  font-weight: 700 !important;
  font-size: 16px !important;
  font-family: var(--font) !important;
  border-radius: 0 !important;
  padding: 0 !important;
  display: block !important;
  letter-spacing: 0.055em !important;
}

yt-live-chat-author-chip[disable-highlighting] #author-name.yt-live-chat-author-chip, yt-live-chat-membership-item-renderer #header-subtext, ytd-sponsorships-live-chat-gift-purchase-announcement-renderer #primary-text, #author-name-chip.yt-live-chat-paid-sticker-renderer, #header-primary-text.yt-live-chat-membership-item-renderer {
  color: var(--black) !important;
  font-size: 16px !important;
  letter-spacing: 0.03em !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
  z-index: 2;
  font-weight: 700 !important;
  line-height: 1.5em !important;
  width: 100%;
  display: flex !important;
  justify-content: center;
  width: 100%;
}

yt-live-chat-membership-item-renderer, ytd-sponsorships-live-chat-gift-purchase-announcement-renderer {
  display: none;
}

#card::before, #header.ytd-sponsorships-live-chat-header-renderer::before {
  content: '';

  position: absolute;
  top: -8px;
  left: -3px;
  width: calc(100% + 3px * 2);
  z-index: 2;
  
  min-height: 73px;
  min-width: 341px;
  border-image-slice: 73 170 0 170 fill;
  border-image-width: 73px 170px 0px 170px;
  border-image-repeat: stretch stretch;
  border-image-source: url("data:image/svg+xml,%3Csvg width='341' height='73' viewBox='0 0 341 73' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cmask id='path-1-outside-1_288_13' maskUnits='userSpaceOnUse' x='0.175102' y='28.7574' width='15.5563' height='15.5563' fill='black'%3E%3Crect fill='white' x='0.175102' y='28.7574' width='15.5563' height='15.5563'/%3E%3Cpath d='M6.53837 40.0759L6.8498 38.7701L7.00655 38.112L8.58028 36.5383L7.00586 34.9639L6.84911 34.3058L6.53906 33L3 36.5383L6.53837 40.0759Z'/%3E%3C/mask%3E%3Cpath d='M6.53837 40.0759L6.8498 38.7701L7.00655 38.112L8.58028 36.5383L7.00586 34.9639L6.84911 34.3058L6.53906 33L3 36.5383L6.53837 40.0759Z' fill='%237E93CE'/%3E%3Cpath d='M6.53837 40.0759L6.53837 42.0759L8.1007 42.0759L9.24264 40.9339L6.53837 40.0759ZM6.8498 38.7701L8.33196 39.657L8.45962 39.4338L8.47071 39.1646L6.8498 38.7701ZM7.00655 38.112L5.38564 37.7175L5.18101 38.6995L5.86038 39.3787L7.00655 38.112ZM8.58028 36.5383L9.72645 37.8051L10.9943 36.5383L9.72645 35.2715L8.58028 36.5383ZM7.00586 34.9639L5.85969 36.2307L5.86038 36.2314L7.00586 34.9639ZM6.84911 34.3058L5.2282 33.9113L5.18025 34.1806L5.30777 34.4037L6.84911 34.3058ZM6.53906 33L8.18061 32.1135L7.80905 31.2929L6.91825 31.3944L6.53906 33ZM3 36.5383L1.35344 35.6518L-0.292122 37.8865L1.85383 39.8051L3 36.5383ZM6.53837 38.0759L6.8498 36.8831L5.36764 35.9962L4.89181 37.6594L6.53837 38.0759ZM6.8498 36.8831L7.00655 36.2249L8.62746 36.6194L8.47071 37.2776L6.8498 36.8831ZM8.62746 36.6194L10.2013 35.0456L7.95928 32.8039L6.38537 34.3776L8.62746 36.6194ZM9.72645 35.2715L8.15203 33.6971L5.85969 36.2307L7.43411 37.8051L9.72645 35.2715ZM8.15134 33.6965L7.99459 33.0384L5.70363 34.5733L5.86038 35.2314L8.15134 33.6965ZM8.39045 34.7004L8.08039 33.3945L4.99772 34.6055L5.30777 35.9113L8.39045 34.7004ZM6.91825 31.3944L3.38507 34.9327L4.61493 36.1439L8.14812 32.6056L6.91825 31.3944ZM4.64656 37.4248L8.18493 40.9628L9.89181 39.1891L6.35344 35.6511L4.64656 37.4248ZM6.53837 42.0759C9.45082 42.0759 11.8381 39.688 11.8381 36.7756L7.8381 36.7756C7.8381 37.4762 7.23945 37.0759 6.53837 37.0759L6.53837 42.0759ZM11.8381 36.7756C11.8381 33.8632 9.45082 31.4753 6.53837 31.4753L6.53837 36.4753C7.23945 36.4753 7.8381 36.075 7.8381 36.7756L11.8381 36.7756ZM6.53837 31.4753C3.62592 31.4753 1.23863 33.8632 1.23863 36.7756L5.23863 36.7756C5.23863 36.075 5.83729 36.4753 6.53837 36.4753L6.53837 31.4753ZM1.23863 36.7756C1.23863 39.688 3.62592 42.0759 6.53837 42.0759L6.53837 37.0759C5.83729 37.0759 5.23863 37.4762 5.23863 36.7756L1.23863 36.7756Z' fill='%23D7E3F7' mask='url(%23path-1-outside-1_288_13)'/%3E%3Cmask id='path-2-outside-2_288_13' maskUnits='userSpaceOnUse' x='325.087' y='28.7574' width='15.5563' height='15.5563' fill='black'%3E%3Crect fill='white' x='325.087' y='28.7574' width='15.5563' height='15.5563'/%3E%3Cpath d='M333.949 40.0759L333.638 38.7701L333.481 38.112L331.907 36.5383L333.482 34.9639L333.638 34.3058L333.949 33L337.488 36.5383L333.949 40.0759Z'/%3E%3C/mask%3E%3Cpath d='M333.949 40.0759L333.638 38.7701L333.481 38.112L331.907 36.5383L333.482 34.9639L333.638 34.3058L333.949 33L337.488 36.5383L333.949 40.0759Z' fill='%237E93CE'/%3E%3Cpath d='M333.949 40.0759L333.949 42.0759L332.387 42.0759L331.245 40.9339L333.949 40.0759ZM333.638 38.7701L332.155 39.657L332.028 39.4338L332.017 39.1646L333.638 38.7701ZM333.481 38.112L335.102 37.7175L335.307 38.6995L334.627 39.3787L333.481 38.112ZM331.907 36.5383L330.761 37.8051L329.493 36.5383L330.761 35.2715L331.907 36.5383ZM333.482 34.9639L334.628 36.2307L334.627 36.2314L333.482 34.9639ZM333.638 34.3058L335.259 33.9113L335.307 34.1806L335.18 34.4037L333.638 34.3058ZM333.949 33L332.307 32.1135L332.679 31.2929L333.57 31.3944L333.949 33ZM337.488 36.5383L339.134 35.6518L340.78 37.8865L338.634 39.8051L337.488 36.5383ZM333.949 38.0759L333.638 36.8831L335.12 35.9962L335.596 37.6594L333.949 38.0759ZM333.638 36.8831L333.481 36.2249L331.86 36.6194L332.017 37.2776L333.638 36.8831ZM331.86 36.6194L330.286 35.0456L332.528 32.8039L334.102 34.3776L331.86 36.6194ZM330.761 35.2715L332.335 33.6971L334.628 36.2307L333.054 37.8051L330.761 35.2715ZM332.336 33.6965L332.493 33.0384L334.784 34.5733L334.627 35.2314L332.336 33.6965ZM332.097 34.7004L332.407 33.3945L335.49 34.6055L335.18 35.9113L332.097 34.7004ZM333.57 31.3944L337.103 34.9327L335.873 36.1439L332.34 32.6056L333.57 31.3944ZM335.841 37.4248L332.303 40.9628L330.596 39.1891L334.134 35.6511L335.841 37.4248ZM333.949 42.0759C331.037 42.0759 328.649 39.688 328.649 36.7756L332.649 36.7756C332.649 37.4762 333.248 37.0759 333.949 37.0759L333.949 42.0759ZM328.649 36.7756C328.649 33.8632 331.037 31.4753 333.949 31.4753L333.949 36.4753C333.248 36.4753 332.649 36.075 332.649 36.7756L328.649 36.7756ZM333.949 31.4753C336.861 31.4753 339.249 33.8632 339.249 36.7756L335.249 36.7756C335.249 36.075 334.65 36.4753 333.949 36.4753L333.949 31.4753ZM339.249 36.7756C339.249 39.688 336.861 42.0759 333.949 42.0759L333.949 37.0759C334.65 37.0759 335.249 37.4762 335.249 36.7756L339.249 36.7756Z' fill='%23D7E3F7' mask='url(%23path-2-outside-2_288_13)'/%3E%3Cpath d='M165 22L157 37H173L165 22Z' fill='%237E93CE'/%3E%3Cpath d='M165 50L173 35H157L165 50Z' fill='%237E93CE'/%3E%3Cpath d='M175 22L183 37H167L175 22Z' fill='%237E93CE'/%3E%3Cpath d='M175 50L167 35H183L175 50Z' fill='%237E93CE'/%3E%3C/svg%3E%0A");
}

#card::after, #header.ytd-sponsorships-live-chat-header-renderer::after {
  content: '';

  position: absolute;
  bottom: -15px;
  left: 0px;
  z-index: 3;

  height: 27px;
  width: 100%;
  
  background-repeat: no-repeat;
  background-position: center;
  background-size: 27px;
  background-image: url("data:image/svg+xml,%3Csvg width='301' height='301' viewBox='0 0 301 301' fill='none' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3E%3Crect width='301' height='301' fill='url(%23pattern0_277_43)'/%3E%3Cdefs%3E%3Cpattern id='pattern0_277_43' patternContentUnits='objectBoundingBox' width='1' height='1'%3E%3Cuse xlink:href='%23image0_277_43' transform='scale(0.00332226)'/%3E%3C/pattern%3E%3Cimage id='image0_277_43' width='301' height='301' xlink:href='data:image/png;base64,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'/%3E%3C/image%3E%3C/defs%3E%3C/svg%3E");
}

#header.yt-live-chat-paid-message-renderer::before, #author-info.yt-live-chat-paid-sticker-renderer::before {
  content: '';

  position: absolute;
  top: -31px;
  left: -55px;
  z-index: 1;
  opacity: 0.2;
  
  height: 119px;
  width: 118px;
  background-image: url("data:image/svg+xml,%3Csvg width='118' height='118' viewBox='0 0 118 118' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M118 59.502L4.58969e-06 59.502M58.1367 58.9922L91.9117 78.4922M88.4951 110.595L29.4951 8.40372M58.5 0.000467821L58.5 111M88.0762 8.15722L36.0762 98.2239M7.6543 88.5644L109.845 29.5645M6 59.5019C6.00001 30.507 29.5051 7.00195 58.5 7.00195C87.495 7.00195 111 30.507 111 59.502C111 88.4969 87.4949 112.002 58.5 112.002C29.5051 112.002 6.00001 88.4969 6 59.502Z' stroke='%2378ADFF' stroke-width='6'/%3E%3C/svg%3E");
}

#header.yt-live-chat-paid-message-renderer::after, #author-info.yt-live-chat-paid-sticker-renderer::after {
  content: '';

  position: absolute;
  top: -31px;
  right: -55px;
  z-index: 1;
  opacity: 0.2;
  
  height: 119px;
  width: 118px;
  background-image: url("data:image/svg+xml,%3Csvg width='118' height='118' viewBox='0 0 118 118' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M118 59.502L4.58969e-06 59.502M58.1367 58.9922L91.9117 78.4922M88.4951 110.595L29.4951 8.40372M58.5 0.000467821L58.5 111M88.0762 8.15722L36.0762 98.2239M7.6543 88.5644L109.845 29.5645M6 59.5019C6.00001 30.507 29.5051 7.00195 58.5 7.00195C87.495 7.00195 111 30.507 111 59.502C111 88.4969 87.4949 112.002 58.5 112.002C29.5051 112.002 6.00001 88.4969 6 59.502Z' stroke='%2378ADFF' stroke-width='6'/%3E%3C/svg%3E");
}`;


export default function OBSEditor() {
  const [cssContent, setCssContent] = useState(DEFAULT_CSS);
  const [messages, setMessages] = useState<ChatMessage[]>(getSampleMessages());
  const [isDark, setIsDark] = useState(true);
  const [connectedStreamId, setConnectedStreamId] = useState<string | null>(null);


  // Apply dark mode class to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
    console.log('Theme toggled:', !isDark ? 'dark' : 'light');
  };

  const handleRefreshMessages = () => {
    setMessages(getSampleMessages());
    console.log('Sample messages refreshed');
  };

  const handleLoadTestMessages = () => {
    setMessages(getTestMessageVariety());
    console.log('Test message variety loaded');
  };

  const handleStreamConnect = (streamId: string) => {
    setConnectedStreamId(streamId);
    console.log('Connected to YouTube stream:', streamId);
    // In a real implementation, you would fetch live chat data here
  };

  const leftPanel = (
    <div className="h-full flex flex-col">
      <CSSEditor 
        value={cssContent} 
        onChange={setCssContent}
        className="flex-1"
      />
    </div>
  );

  const rightPanel = (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-2 border-b bg-card">
        <span className="text-sm font-medium">Live Preview</span>
        <div className="flex gap-1">
          <YouTubeSetup onStreamConnect={handleStreamConnect} />
          <Button 
            size="sm" 
            variant="outline"
            onClick={handleLoadTestMessages}
            data-testid="button-test-messages"
          >
            Test Messages
          </Button>
        </div>
      </div>
      <ChatPreview 
        cssContent={cssContent}
        messages={messages}
        onRefresh={handleRefreshMessages}
        className="flex-1 border-0"
      />
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-background" data-testid="container-obs-editor">
      <AppHeader onToggleTheme={handleToggleTheme} />
      
      <div className="flex-1 min-h-0">
        <SplitLayout 
          leftPanel={leftPanel}
          rightPanel={rightPanel}
        />
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-muted-foreground border-t bg-card">
        <div className="flex items-center gap-4">
          <span data-testid="text-status">Ready</span>
          <span>{messages.length} messages loaded</span>
          <span>CSS: {cssContent.split('\n').length} lines</span>
        </div>
        <div className="flex items-center gap-2">
          <span>OBS Browser Source CSS Editor v1.0</span>
        </div>
      </div>
    </div>
  );
}