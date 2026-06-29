const Footer = () => {
  const languages = [
    'English (UK)', 'हिन्दी', 'اردو', 'தமிழ்', 'বাংলা', 'मराठी', 'తెలుగు', 'More languages...'
  ];
  
  const topLinks = [
    'Sign up', 'Log in', 'Messenger', 'Facebook Lite', 'Video', 'Meta Pay', 'Meta Store', 
    'Meta Quest', 'Ray-Ban Meta', 'Meta AI', 'Instagram', 'Threads', 'Privacy Policy'
  ];
  
  const bottomLinks = [
    'Privacy Centre', 'About', 'Create ad', 'Create Page', 'Developers', 'Careers', 
    'Cookies', 'AdChoices', 'Terms', 'Help', 'Contact uploading and non-users'
  ];

  return (
    <footer className=" bg-white py-8 font-normal font-sans text-xs text-[#737373]">
      <div className="max-w-245 mx-auto px-5">
        
        {/* Language Selection */}
        <div className="flex flex-wrap gap-4 mb-2.5">
          {languages.map((lang, index) => (
            <a key={index} href="#" className="hover:underline">
              {lang}
            </a>
          ))}
        </div>

        {/* Top Link Row */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-2.5">
          {topLinks.map((link, index) => (
            <a key={index} href="#" className="hover:underline">
              {link}
            </a>
          ))}
        </div>

        {/* Bottom Link Row */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-3">
          {bottomLinks.map((link, index) => (
            <a key={index} href="#" className="hover:underline">
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-xs">
          <span>Meta © 2026</span>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;