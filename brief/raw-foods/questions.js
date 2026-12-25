window.BRIEF = {
 "id": "raw-foods",
 "client": "Raw foods store",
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
     "hint": "For example: we sell rice, beans, garri and palm oil to homes and to shops across Lagos."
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
   "title": "Your customers and goals",
   "questions": [
    {
     "name": "clients",
     "short": "Their customers",
     "ask": "Who buys from you?",
     "need": true,
     "pick": [
      "Homes and families",
      "Market traders",
      "Shops and supermarkets",
      "Restaurants and caterers",
      "Schools or hotels",
      "Distributors",
      "Customers abroad"
     ]
    },
    {
     "name": "split",
     "short": "Retail and wholesale split",
     "ask": "How much of your business is retail, and how much is wholesale?",
     "hint": "A rough guess is fine, such as 70% retail and 30% wholesale."
    },
    {
     "name": "goal",
     "short": "How customers should order",
     "ask": "How should customers order on the website?",
     "need": true,
     "pick": [
      "Add to cart and pay online",
      "Order on the website, pay on delivery",
      "See products, then order on WhatsApp",
      "Ask for a wholesale quote"
     ]
    },
    {
     "name": "why",
     "short": "Why customers choose them",
     "ask": "Why do customers choose you over other sellers?",
     "long": true
    },
    {
     "name": "rivals",
     "short": "Competitors",
     "ask": "Which sellers do you compete with?",
     "hint": "Names, website links or social pages."
    }
   ]
  },
  {
   "title": "Your products",
   "questions": [
    {
     "name": "types",
     "short": "Types of food",
     "ask": "What do you sell?",
     "need": true,
     "pick": [
      "Rice and grains",
      "Beans and legumes",
      "Garri, yam and flours",
      "Oils",
      "Spices and seasoning",
      "Fresh vegetables and fruit",
      "Meat and poultry",
      "Fish and seafood",
      "Dried foods",
      "Nuts and seeds"
     ]
    },
    {
     "name": "products",
     "short": "Main products, sizes and prices",
     "ask": "List your main products, with sizes and prices",
     "long": true,
     "hint": "For example: ofada rice, 5 kg bag, and its price. Ten is enough for now. You can send the full list later."
    },
    {
     "name": "count",
     "short": "Number of products",
     "ask": "About how many products will be on the website?",
     "one": true,
     "pick": [
      "Under 20",
      "20 to 50",
      "51 to 200",
      "More than 200"
     ]
    },
    {
     "name": "units",
     "short": "Units sold",
     "ask": "How do you sell them?",
     "pick": [
      "By kg",
      "By bag",
      "By carton",
      "By litre",
      "By paint bucket or mudu",
      "By piece",
      "By bunch or basket"
     ]
    },
    {
     "name": "changes",
     "short": "How often prices change",
     "ask": "How often do your prices change?",
     "one": true,
     "pick": [
      "Every day",
      "Every week",
      "Every month",
      "Rarely"
     ]
    },
    {
     "name": "stock",
     "short": "Showing stock",
     "ask": "Should the website show when something is out of stock?",
     "one": true,
     "pick": [
      "Yes",
      "No",
      "Not sure"
     ]
    }
   ]
  },
  {
   "title": "Wholesale",
   "questions": [
    {
     "name": "minimum",
     "short": "Smallest wholesale order",
     "ask": "What is the smallest wholesale order you accept?",
     "hint": "For example: 10 bags, or a minimum amount in naira."
    },
    {
     "name": "wholesaleprice",
     "short": "Who sees wholesale prices",
     "ask": "Who should see wholesale prices?",
     "one": true,
     "pick": [
      "Everyone",
      "Only approved wholesale buyers",
      "Nobody, they ask for a quote"
     ]
    },
    {
     "name": "discounts",
     "short": "Bulk discounts",
     "ask": "Do prices drop as people buy more?",
     "long": true,
     "hint": "Tell us how it works, such as one price for 10 bags and a lower one for 50."
    },
    {
     "name": "terms",
     "short": "Wholesale payment terms",
     "ask": "How do wholesale buyers pay you?",
     "pick": [
      "Full payment first",
      "Part payment, then balance",
      "Pay on delivery",
      "Credit for trusted buyers"
     ]
    }
   ]
  },
  {
   "title": "Payment and delivery",
   "questions": [
    {
     "name": "pay",
     "short": "Payment methods",
     "ask": "How should customers pay?",
     "need": true,
     "pick": [
      "Bank transfer",
      "Card",
      "USSD",
      "Pay on delivery"
     ]
    },
    {
     "name": "gateway",
     "short": "Online payment account",
     "ask": "Do you have an online payment account?",
     "one": true,
     "pick": [
      "Paystack",
      "Flutterwave",
      "Another one",
      "None yet"
     ],
     "hint": "Never send us passwords or card details."
    },
    {
     "name": "areas",
     "short": "Delivery areas and fees",
     "ask": "Where do you deliver, and what does it cost?",
     "long": true,
     "hint": "Include how long delivery takes, and whether customers can pick up."
    },
    {
     "name": "riders",
     "short": "Who delivers",
     "ask": "Who handles delivery?",
     "one": true,
     "pick": [
      "Our own riders or vans",
      "A delivery company",
      "Customers pick up",
      "A mix"
     ]
    },
    {
     "name": "returns",
     "short": "Returns and spoiled food",
     "ask": "What happens if food arrives damaged or spoiled?",
     "long": true
    },
    {
     "name": "approvals",
     "short": "Food approvals",
     "ask": "Do you have food registrations or certificates to show?",
     "hint": "For example: NAFDAC numbers for packaged products. Write none if you have none."
    },
    {
     "name": "orders",
     "short": "Who receives orders",
     "ask": "Who will receive orders, and how?",
     "hint": "For example: Amaka, by WhatsApp and email."
    }
   ]
  },
  {
   "title": "Look and content",
   "questions": [
    {
     "name": "logo",
     "short": "Logo",
     "ask": "Do you have a logo?",
     "one": true,
     "pick": [
      "Yes, and I can send it",
      "Yes, but it needs improving",
      "No, I need one"
     ]
    },
    {
     "name": "colours",
     "short": "Brand colours",
     "ask": "Which colours should we use, or avoid?",
     "hint": "Write \"you decide\" if you have no preference."
    },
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
     "hint": "Clear photos of your real products sell best.",
     "one": true,
     "pick": [
      "Yes, good quality",
      "Some, but not enough",
      "No"
     ]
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
