window.BRIEF = {
 "id": "accounting",
 "client": "Accounting consultancy",
 "steps": [
  {
   "title": "Your business",
   "questions": [
    {
     "name": "business",
     "short": "Business name",
     "ask": "What is your business name?",
     "need": true,
     "auto": "organization",
     "hint": "Write it exactly as it should appear on the website."
    },
    {
     "name": "person",
     "short": "Contact person and role",
     "ask": "Your name and role",
     "need": true,
     "auto": "name"
    },
    {
     "name": "phone",
     "short": "Phone or WhatsApp",
     "ask": "Your phone or WhatsApp number",
     "need": true,
     "type": "tel",
     "auto": "tel"
    },
    {
     "name": "email",
     "short": "Email",
     "ask": "Your email address",
     "need": true,
     "type": "email",
     "auto": "email"
    },
    {
     "name": "about",
     "short": "What the business does",
     "ask": "In a few sentences, what does your business do?",
     "need": true,
     "long": true,
     "hint": "For example: we handle bookkeeping, tax and audit for small companies in Lagos."
    },
    {
     "name": "where",
     "short": "Location and opening hours",
     "ask": "Where are you based, and when are you open?",
     "long": true,
     "hint": "Give the address only if you want it shown on the website."
    },
    {
     "name": "links",
     "short": "Current website and social pages",
     "ask": "Do you have a website or social media pages now?",
     "long": true,
     "hint": "Paste the links, or write none."
    }
   ]
  },
  {
   "title": "Your logo and colours",
   "note": "These set the look of the whole website.",
   "questions": [
    {
     "name": "logo",
     "short": "Logo",
     "ask": "Do you have a logo?",
     "need": true,
     "one": true,
     "pick": [
      "Yes, use it as it is",
      "Yes, but it needs improving",
      "No, I need one"
     ]
    },
    {
     "name": "logofile",
     "short": "Logo file",
     "ask": "Attach your logo",
     "files": ".png,.jpg,.jpeg,.webp,.svg,.pdf,.ai,.eps,.psd,.zip",
     "hint": "The clearest copy you have. PNG, SVG or PDF is best, but a photo is fine."
    },
    {
     "name": "colours",
     "short": "Company colours",
     "ask": "What are your company colours?",
     "need": true,
     "hint": "Names or codes, such as navy blue and gold, or #0B2A5B. Write \"you decide\" if you have none."
    },
    {
     "name": "mix",
     "short": "How to combine the colours",
     "ask": "How should the colours be combined?",
     "one": true,
     "pick": [
      "One main colour, the other for small details",
      "Equal amounts of each",
      "Mostly white, with our colours as accents",
      "You decide"
     ]
    },
    {
     "name": "avoid",
     "short": "Colours or styles to avoid",
     "ask": "Are there colours or styles we should avoid?"
    },
    {
     "name": "guide",
     "short": "Brand guide or company profile",
     "ask": "Attach your brand guide, company profile or flyer",
     "files": ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,.txt,.jpg,.jpeg,.png",
     "hint": "Only if you have one. It shows us your fonts, colours and wording."
    }
   ]
  },
  {
   "title": "Your clients and goals",
   "questions": [
    {
     "name": "clients",
     "short": "Their clients",
     "ask": "Who are your clients?",
     "need": true,
     "pick": [
      "Individuals",
      "New businesses",
      "Small and medium businesses",
      "Large companies",
      "Charities and NGOs",
      "Schools or churches",
      "Government bodies"
     ]
    },
    {
     "name": "industries",
     "short": "Industries and client locations",
     "ask": "Which industries and locations do you serve?",
     "long": true,
     "hint": "For example: retailers and restaurants in Lagos, or clients anywhere in Nigeria or abroad."
    },
    {
     "name": "goal",
     "short": "What visitors should do",
     "ask": "What should visitors do on the website?",
     "need": true,
     "pick": [
      "Book a consultation",
      "Call or WhatsApp us",
      "Send an enquiry",
      "Ask for a quote",
      "Read about our services",
      "Download guides or forms"
     ]
    },
    {
     "name": "why",
     "short": "Why clients choose them",
     "ask": "Why do clients choose you over other firms?",
     "long": true
    },
    {
     "name": "rivals",
     "short": "Competitors",
     "ask": "Which firms do you compete with?",
     "hint": "Names or website links."
    }
   ]
  },
  {
   "title": "Your services",
   "questions": [
    {
     "name": "services",
     "short": "Services",
     "ask": "Which services do you offer?",
     "need": true,
     "pick": [
      "Bookkeeping",
      "Tax filing and planning",
      "Audit and assurance",
      "Payroll",
      "Financial reporting",
      "Company registration",
      "Business advisory",
      "Budgeting and forecasting",
      "Accounting software setup",
      "Training"
     ]
    },
    {
     "name": "moreservices",
     "short": "Other services, and which matters most",
     "ask": "Any other services? Which one do you most want to sell?",
     "long": true
    },
    {
     "name": "fees",
     "short": "Showing fees",
     "ask": "Should the website show your fees?",
     "one": true,
     "pick": [
      "Yes, show prices",
      "Show \"from\" prices",
      "No, ask for a quote"
     ]
    },
    {
     "name": "booking",
     "short": "Booking consultations",
     "ask": "How should people book a consultation?",
     "one": true,
     "pick": [
      "Pick a time online",
      "Send a request and we reply",
      "Call or WhatsApp only",
      "No booking needed"
     ]
    },
    {
     "name": "meeting",
     "short": "Consultation details",
     "ask": "Tell us about your consultations",
     "hint": "For example: free or paid, how long, at your office or online."
    }
   ]
  },
  {
   "title": "Trust and pages",
   "note": "People share private financial details with an accountant, so proof matters.",
   "questions": [
    {
     "name": "licences",
     "short": "Qualifications and registrations",
     "ask": "Which qualifications, memberships and registrations can we show?",
     "long": true,
     "hint": "For example: ICAN, ANAN, CITN or your CAC registration number. List only those that are current."
    },
    {
     "name": "team",
     "short": "Team members to show",
     "ask": "Who should appear on the team page?",
     "long": true,
     "hint": "Name, role and qualifications for each person, or write none."
    },
    {
     "name": "proof",
     "short": "Results and testimonials",
     "ask": "Do you have client testimonials or results we can publish?",
     "long": true,
     "hint": "Share only what your clients have allowed you to make public."
    },
    {
     "name": "pages",
     "short": "Pages needed",
     "ask": "Which pages do you need?",
     "pick": [
      "Home",
      "About us",
      "Services",
      "Team",
      "Industries",
      "Testimonials",
      "Articles or tax tips",
      "Common questions",
      "Book a consultation",
      "Contact"
     ]
    },
    {
     "name": "private",
     "short": "Client documents",
     "ask": "Do clients need to send you documents through the website?",
     "one": true,
     "pick": [
      "Yes",
      "No",
      "Not sure"
     ],
     "hint": "This needs extra security, so it affects the price."
    }
   ]
  },
  {
   "title": "Look and content",
   "questions": [
    {
     "name": "feel",
     "short": "How the website should feel",
     "ask": "How should the website feel?",
     "pick": [
      "Professional",
      "Friendly",
      "Premium",
      "Simple",
      "Bold",
      "Traditional",
      "Modern"
     ]
    },
    {
     "name": "likes",
     "short": "Websites they like, and why",
     "ask": "Which websites do you like, and why?",
     "long": true,
     "hint": "Two or three links are enough. They can be from any kind of business."
    },
    {
     "name": "photos",
     "short": "Photos",
     "ask": "Do you have photos we can use?",
     "hint": "For example: your team, your office, your work.",
     "one": true,
     "pick": [
      "Yes, good quality",
      "Some, but not enough",
      "No"
     ]
    },
    {
     "name": "photofiles",
     "short": "Photos attached",
     "ask": "Attach your best photos",
     "files": "image/*",
     "hint": "Three to five is enough for the homepage."
    },
    {
     "name": "words",
     "short": "Who writes the text",
     "ask": "Who will write the words on the website?",
     "one": true,
     "pick": [
      "We will send the text",
      "Please write it for us",
      "We will do it together"
     ]
    }
   ]
  },
  {
   "title": "Practical details",
   "questions": [
    {
     "name": "domain",
     "short": "Domain name",
     "ask": "Do you own a web address, such as yourbusiness.com?",
     "hint": "If you do, write it here. If not, write the one you would like."
    },
    {
     "name": "mailbox",
     "short": "Business email on own domain",
     "ask": "Do you need email addresses at your own web address?",
     "one": true,
     "pick": [
      "Yes",
      "We already have them",
      "No",
      "Not sure"
     ]
    },
    {
     "name": "editing",
     "short": "Who updates the site",
     "ask": "Who will update the website after it is finished?",
     "one": true,
     "pick": [
      "Our own team",
      "We would like you to do it",
      "Not sure yet"
     ]
    },
    {
     "name": "budget",
     "short": "Budget",
     "ask": "What budget do you have in mind?",
     "hint": "A rough range in naira is fine. It helps us suggest what fits."
    },
    {
     "name": "deadline",
     "short": "Preferred date",
     "ask": "Is there a date you would like it ready by?"
    },
    {
     "name": "approver",
     "short": "Who approves the design",
     "ask": "Who will approve the design?",
     "hint": "The name of one person who gives the final yes."
    },
    {
     "name": "extra",
     "short": "Anything else",
     "ask": "Is there anything else we should know?",
     "long": true
    }
   ]
  }
 ]
};
