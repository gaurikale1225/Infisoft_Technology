export const COMPANY_INFO = {
  name: 'Infisoft Technologies',
  tagline: 'Empowering businesses with innovative software, web, and digital solutions.',
  email: 'sales@infisoft.co.in',
  phones: [
    { label: 'Primary Desk', display: '+91 99700 58023', href: 'tel:+919970058023' },
    { label: 'Sales & WhatsApp', display: '+91 94056 51181', href: 'tel:+919405651181' },
    { label: 'Office Line', display: '+91 87797 86313', href: 'tel:+918779786313' },
  ],
  whatsapp: {
    display: '+91 94056 51181',
    href: 'https://wa.me/919405651181',
  },
  offices: [
    {
      id: 'pune',
      city: 'Pune Office (Headquarters)',
      shortLocation: 'Pune, Maharashtra, India',
      address:
        '5, Ratnamala Complex, Near Shivaji Putala, Tanaji Chowk, Kothrud, Pune 411038, India.',
      mapEmbedUrl:
        'https://www.google.com/maps?q=Ratnamala+Complex+Tanaji+Chowk+Kothrud+Pune+411038&output=embed',
      mapDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=5+Ratnamala+Complex+Tanaji+Chowk+Kothrud+Pune+411038+India',
    },
    {
      id: 'mumbai',
      city: 'Mumbai Office',
      shortLocation: 'Andheri West, Mumbai, India',
      address:
        'Office No. 205, Universal Industrial Estate, Near Wadia School and Azad Nagar Metro Station, J. P. Road, Andheri West, Mumbai 400058, India.',
      mapEmbedUrl:
        'https://www.google.com/maps?q=Universal+Industrial+Estate+JP+Road+Andheri+West+Mumbai+400058&output=embed',
      mapDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=Universal+Industrial+Estate+JP+Road+Andheri+West+Mumbai+400058+India',
    },
  ],
  // Only genuine verified official social/messaging channels are listed
  verifiedChannels: [
    {
      name: 'WhatsApp',
      href: 'https://wa.me/919405651181',
      icon: 'bi-whatsapp',
      ariaLabel: 'Chat with Infisoft Technologies on WhatsApp',
    },
    {
      name: 'Email',
      href: 'mailto:sales@infisoft.co.in',
      icon: 'bi-envelope-fill',
      ariaLabel: 'Email Infisoft Technologies',
    },
    {
      name: 'Phone',
      href: 'tel:+919970058023',
      icon: 'bi-telephone-fill',
      ariaLabel: 'Call Infisoft Technologies',
    },
  ],
  aboutPillars: [
    {
      title: 'Our Mission',
      text: 'To empower businesses through innovative, reliable, and user-friendly technology solutions.',
      accent: 'teal',
      icon: 'bi-compass',
    },
    {
      title: 'Our Vision',
      text: 'To create meaningful digital experiences that help businesses adapt, innovate, and grow.',
      accent: 'mustard',
      icon: 'bi-stars',
    },
    {
      title: 'Our Approach',
      text: 'Understanding requirements, creating practical solutions, and delivering technology with a focus on quality and usability.',
      accent: 'coral',
      icon: 'bi-layers',
    },
  ],
  // Genuine approved client testimonials only. Kept empty until approved client quotes are provided.
  approvedTestimonials: [],
};
