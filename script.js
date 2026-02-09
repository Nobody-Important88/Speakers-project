

const speakers = [{
  img: "images/dr.png",
  Name: "Dr.SarahChen",
  Title: "Chief AI Researcher",
  Organization: "TechVision Labs",
  Bio: "Dr. Chen is a leading expert in machine learning with over 15 years of experience. She has published more than 50 papers on neural networks and AI ethics.",
  Topic: "The Future of Ethical AI Development",
  Expertise: "Machine Learning & AI Ethics",
  Events: "Tech Summit 2024",
},
    {
  img: "images/ceo.jpg",
  Name: "Marcus Rodriguez",
  Title: "Founder & CEO",
  Organization: "GreenTech Innovations",
  Bio: "Marcus is a serial entrepreneur passionate about sustainable technology. He has founded three successful startups focused on clean energy solutions.",
  Topic: "Building Sustainable Startups in a Digital Age",
  Expertise: "Entrepreneurship & Sustainability",
  Events: "Startup Grind Global",
},
{
  img: "images/dr2.png",
  Name: "Dr. Amara Okafor",
  Title: "Director of Cybersecurity",
  Organization: "SecureNet Solutions",
  Bio: "Dr. Okafor specializes in cybersecurity and threat intelligence. She advises governments and private sector organizations on digital security strategies.",
  Topic: "Protecting Your Digital Assets: A Cybersecurity Strategies",
  Expertise: "Cybersecurity & Threat Intelligence",
  Events: "CyberSec World",
},
{
  img: "images/designer.png",
  Name: "James Patterson",
  Title: "Head of Product Design",
  Organization: "DesignFirst Studio",
  Bio: "James has led design teams at major tech companies for over a decade. His work has won multiple design awards and shaped user experiences for millions.",
  Topic: "Human-Centered Design in the Age of AI",
  Expertise: "UX Design & Product Strategy",
  Events: "Design Conference 2024",
},
{
  img: "images/data scientist.png",
  Name: "Dr. Priya Sharma",
  Title: "VP of Data Science",
  Organization: "Analytics Corp",
  Bio: "Dr. Sharma leads data science initiatives that drive business transformation. She is known for making complex data accessible and actionable.",
  Topic: "Data-Driven Decision Making: From Insights to Impact",
  Expertise: "Data Science & Business Analytics",
  Events: "Big Data & AI Summit",
},
{
  img: "images/Blockchain developer.png",
  Name: "Alex Thompson",
  Title: "Blockchain Architect",
  Organization: "CryptoChain Technologies",
  Bio: "Alex is a pioneer in blockchain technology and decentralized systems. He’s contributed to several major blockchain protocols and advises on Web3 strategies.",
  Topic: "Blockchain Beyond Cryptocurrency: Real-World Applications",
  Expertise: "Blockchain & Web3",
  Events: "Blockchain Expo",
},
{
  img: "images/marketing officer.png",
  Name: "Lisa Wang",
  Title: "Chief Marketing Officer",
  Organization: "BrandSpark Agency",
  Bio: "Lisa has revolutionized digital marketing strategies for global brands. Her campaigns have generated billions in revenue and won numerous industry awards.",
  Topic: "Marketing in 2026: Authenticity Meets Automation",
  Expertise: "Digital Marketing & Brand Strategy",
  Events: "Marketing Week Live",

},
{
  img: "images/quantom.png",
  Name: "Dr. Michael Foster",
  Title: "Quantum Computing Researcher",
  Organization: "Quantum Dynamics Institute",
  Bio: "Dr. Foster is at the forefront of quantum computing research. His work on quantum algorithms has potential applications in cryptography and optimization.",
  Topic: "Quantum Computing: The Next Computing Revolution",
  Expertise: "Quantum Computing & Physics",
  Events: "Quantum Tech Congress",
}

    
]



function diplayspeakers(){
    const grid = document.getElementById('speakerGrid')
    let html =''
    for(let i=0;i<speakers.length;i++){
        
        html +=`
          <div class="speaker-content">
          
              <div><img src="${speakers[i].img}" alt="${speakers[i].Name}" width=50px; height=50px;/>
              </div>
              <div><h2>${speakers[i].Name}</h2></div>
              <div>${speakers[i].Title}</div>
              <div>${speakers[i].Organization}</div>
              <div>${speakers[i].Bio}</div>
              <div><h3>Topic: ${speakers[i].Topic}</h3></div>
              <div><p style="color: rgb(63, 163, 197);">Enterprise: </p>${speakers[i].Expertise}</div>
              <div><p style="color: rgb(63, 163, 197);">Previous Events: </p>${speakers[i].Events}</div>
              <div class="links"><a href="https://www.twitter.com/" target="_blank" > Twitter </a><a href="https://www.linkedin.com/" target="_blank" > LinkedIn </a><a href="https://www.website.com/" target="_blank" > Website </a></div>

          </div>
        `;
    }grid.innerHTML = html;
}


diplayspeakers();



















