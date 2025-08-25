
import React from 'react';

export const GEMINI_MODEL_NAME = "gemini-2.5-flash-preview-04-17";

export const AppTitle = "GenAI Agent Sustainable Process Assistant";

export const AppTagline = "AI-powered insights for greener and economically viable production.";

export const LeafIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

export const DollarIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 11.219 12.768 11 12 11c-.768 0-1.536.219-2.121.727l-.879.659M7.528 10.727A3 3 0 0110.5 9h3a3 3 0 012.972 1.727" />
  </svg>
);

export const LightBulbIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311V21m-3.75-2.311V21m0 0a2.25 2.25 0 01-2.25-2.25V18c0-1.035.263-2.003.738-2.802A5.968 5.968 0 0112 6c1.82 0 3.497.632 4.762 1.698.475.8.738 1.767.738 2.802v.739a2.25 2.25 0 01-2.25 2.25H12M5.25 12h.008v.008H5.25V12zm8.25 0h.008v.008H13.5V12zm0 3.75h.008v.008H13.5v-3.75z" />
  </svg>
);

export const BrainIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className || "w-10 h-10"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M15.75 3v1.5m0 16.5v-1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-1.12-.204-2.19-.578-3.162M12 3c-.104 0-.206.004-.308.01M12 3c.103 0 .205.004.308.01M12 6.75A2.25 2.25 0 1012 11.25a2.25 2.25 0 000-4.5zM12 6.75v-.018M12 11.25v.018m0 0v4.482c0 .617.203 1.192.562 1.662l.004.005c.01.011.02.022.03.033.05.05.101.098.156.144L15 21M12 11.25v.018m0 0H9.75M12 11.25v.018m0 0h2.25m-2.25 4.528V18m0 3a3 3 0 003-3h-3V6.75a3 3 0 00-3 3v4.482A3.734 3.734 0 0112 15.75zm-3.75-1.2h.008v.008H8.25v-.008zm3.75 0h.008v.008H12v-.008zm3.75 0h.008v.008h-.008v-.008zm0-3.75h.008v.008h-.008V12zm0-3.75h.008v.008h-.008v-.008zm-3.75 0h.008v.008H12V8.25zm-3.75 0h.008v.008H8.25V8.25z" />
  </svg>
);
    
