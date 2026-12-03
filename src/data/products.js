const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=78`;
export const products = [
 {id:1,name:'Diwali Special Hamper',category:'Festive Combos',price:499,oldPrice:649,description:'A festive edit of gourmet treats and little delights.',image:img('photo-1607344645866-009c320b63e0'),tag:'Bestseller'},
 {id:2,name:'Office Munch Box',category:'Snacks Combos',price:249,oldPrice:299,description:'A cheerful assortment for the afternoon pause.',image:img('photo-1604908176997-125f25cc6f3d')},
 {id:3,name:'Executive Gift Box',category:'Premium Gifts',price:799,oldPrice:999,description:'Considered essentials for the modern workday.',image:img('photo-1544816155-12df9643f363'),tag:'Popular'},
 {id:4,name:'Employee Welcome Kit',category:'Custom Gifts',price:599,oldPrice:749,description:'A warm first-day welcome, beautifully put together.',image:img('photo-1513519245088-0e12902e5a38')},
 {id:5,name:'Healthy Snack Box',category:'Snacks Combos',price:349,description:'A feel-good mix for mindful moments.',image:img('photo-1490645935967-10de6ba17061')},
 {id:6,name:'Tech Lover Box',category:'Premium Gifts',price:999,oldPrice:1199,description:'Useful desk companions for curious minds.',image:img('photo-1496181133206-80ce9b88a853'),tag:'Premium'},
 {id:7,name:'Tea-Time Treat Box',category:'Snacks Combos',price:399,description:'A little something for the 4 pm ritual.',image:img('photo-1544787219-7f47a6a5b3c5')},
 {id:8,name:'Festive Signature Set',category:'Festive Combos',price:899,description:'A thoughtful celebration in a keepsake box.',image:img('photo-1603006905003-be475563bc59')},
 {id:9,name:'Diwali Celebration Hamper',category:'Festive Combos',price:1099,description:'A generous festive assortment for teams and loved ones.',image:img('photo-1608755728617-aefab37d2df4')},
 {id:10,name:'Christmas Keepsake Box',category:'Festive Combos',price:749,description:'Seasonal treats wrapped in a keepsake-worthy presentation.',image:img('photo-1512909006721-3d6018887383')},
 {id:11,name:'Pongal Harvest Hamper',category:'Festive Combos',price:649,description:'A warm seasonal selection inspired by the harvest celebration.',image:img('photo-1607344645866-009c320b63e0')},
 {id:12,name:'New Year Celebration Set',category:'Festive Combos',price:899,description:'A bright beginning, thoughtfully boxed.',image:img('photo-1549465220-1a8b9238cd48')},
 {id:13,name:'Mini Snack Box',category:'Snacks Combos',price:199,description:'A compact pick-me-up for busy afternoons.',image:img('photo-1604908176997-125f25cc6f3d')},
 {id:14,name:'Tea-Time Combo',category:'Snacks Combos',price:399,description:'A comforting mix for the everyday tea break.',image:img('photo-1547592180-85f173990554')},
 {id:15,name:'Premium Snack Box',category:'Snacks Combos',price:599,description:'A generous assortment for sharing and celebrating.',image:img('photo-1490645935967-10de6ba17061')},
 {id:16,name:'Chocolate Hampers',category:'Snacks Combos',price:549,description:'A sweet little collection for chocolate lovers.',image:img('photo-1548907040-4d42c1c7a3a6')},
 {id:17,name:'Work Desk Gift Box',category:'Premium Gifts',price:899,description:'A refined set of essentials for a considered workspace.',image:img('photo-1496181133206-80ce9b88a853')},
 {id:18,name:'Smart Office Box',category:'Premium Gifts',price:1199,description:'Smart everyday companions, selected for modern work.',image:img('photo-1498050108023-c5249f4df085')},
 {id:19,name:'Luxury Executive Box',category:'Premium Gifts',price:1799,description:'A premium gifting edit for standout moments.',image:img('photo-1544816155-12df9643f363')},
 {id:20,name:'Corporate Accessories Set',category:'Premium Gifts',price:1299,description:'Useful desk and travel accessories with a premium finish.',image:img('photo-1523275335684-37898b6baf30')},
 {id:21,name:'Customized Coffee Mug',category:'Custom Gifts',price:299,description:'A daily favourite made personal with your artwork.',image:img('photo-1514228742587-6b1558feca3d')},
 {id:22,name:'Branded Office Kit',category:'Custom Gifts',price:699,description:'A coordinated set of branded everyday essentials.',image:img('photo-1544816155-12df9643f363')},
 {id:23,name:'Personalized Notebook',category:'Custom Gifts',price:349,description:'A beautiful place for ideas, plans and new beginnings.',image:img('photo-1517842645767-c639042777db')},
 {id:24,name:'Branded Bottle',category:'Custom Gifts',price:499,description:'A practical everyday companion with your brand identity.',image:img('photo-1602143407151-7111542de6e8')}
];
export const categories = [
 {name:'Festive Combos',desc:'Celebrate beautifully, season after season.',image:img('photo-1607344645866-009c320b63e0'),path:'/festive-combos'},
 {name:'Snacks Combos',desc:'Curated bites for brighter workdays.',image:img('photo-1490645935967-10de6ba17061'),path:'/snacks-combos'},
 {name:'Premium Gifts',desc:'Executive essentials with a thoughtful edge.',image:img('photo-1544816155-12df9643f363'),path:'/premium-gifts'},
 {name:'Custom Gifts',desc:'Your people. Your identity. Your story.',image:img('photo-1513519245088-0e12902e5a38'),path:'/custom-gifts'}
];
