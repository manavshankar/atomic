import { Code, Users, Zap, Globe, Github, Twitter} from 'lucide-react';
import profilePicture from '../assets/manav.jpg'

const features = [
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Built by designers and developers who share a passion for beautiful UI components.'
  },
  {
    icon: Code,
    title: 'Framework Agnostic',
    description: 'Our components can be implemented in any modern frontend framework.'
  },
  {
    icon: Globe,
    title: 'Global Contributors',
    description: 'Designers and developers from around the world contribute to our platform.'
  },
  {
    icon: Zap,
    title: 'Constant Updates',
    description: 'New components and features are added regularly based on community feedback.'
  }
];

const About = () => {
  return (
    <div className="min-h-screen relative">
      <main className="mx-auto mt-5">
        <section className="relative text-center mx-auto about-bg pt-24">
          <h1 className="text-4xl font-bold mb-6 py-16">About <span className='brand font-normal underline decoration-primary/70'>atomic</span></h1>
          <p className="text-xl mx-auto text-muted-foreground mb-8 max-w-3xl">
            We're on a mission to help designers and developers create beautiful, accessible, and consistent user interfaces.
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full h-10 items-center gap-2 px-3  flex flex-row bg-primary">
              <Github className="mr-2 h-4 w-4" />
              <p>GitHub</p>
            </button>
            <button className="rounded-full h-10 items-center gap-2 px-3 flex  flex-row bg-white border-2">
              <Twitter className="mr-2 h-4 w-4" />
              <p>Twitter</p>
            </button>
          </div>
        </section>
        
        <hr className="my-12" />
        
        {/* Our Story */}
        <section className="py-12 px-4 text-left max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className='text-left text-lg mb-4'>
                Atomic was created to make sharing and discovering UI designs simple and accessible.
              </p>
              <p className='text-left text-lg mb-4'>
                With a focus on collaboration and creativity, the platform allows users to explore diverse projects, connect with like-minded individuals, and stay inspired.
              </p>
              <p className='text-left text-lg mb-4'>
                It's a space where designers and developers can learn, grow, and bring fresh ideas to life.
              </p>
            </div>
            <div className="bg-muted/30 p-8 rounded-2xl">
              <h3 className="text-xl font-medium mb-4">Our Mission</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="bg-primary/20 text-primary p-1 rounded mr-3 mt-0.5">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>To provide high-quality, accessible UI components for everyone</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-primary/20 text-primary p-1 rounded mr-3 mt-0.5">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>To foster a collaborative community of designers and developers</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-primary/20 text-primary p-1 rounded mr-3 mt-0.5">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>To accelerate the development process with ready-to-use components</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        
        {/* Features */}
        <section className="py-12 px-4 text-left max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">What Makes Us Different</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
        
        {/* Team */}
        <section className="py-12 px-4 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Meet the Team</h2>
          <div className="flex md:flex-row flex-col md:gap-20 gap-5">
              <div className="mx-auto">
                <div className="relative mb-4 w-40 h-40 overflow-hidden rounded-full">
                  <img 
                    src={profilePicture} 
                    alt="Manav Shankar" 
                    className="w-full h-full object-cover scale-150 translate-x-5"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-medium">Manav Shankar</h3>
                <p className="text-sm text-muted-foreground items-start">Developer</p>
              </div>
              <div className='my-auto text-center md:text-left'>
                An aspiring software developer with a passion for full-stack development.
                I’m focused on building both the front-end and back-end of applications to create seamless, user-friendly experiences.
                This project is part of my journey to learn and grow in areas such as web development, server-side programming, and database management.
                I’m excited to share what I’ve learned and continue exploring new ways to make an impact with technology.
              </div>
          </div>
        </section>
        
        {/* Contact */}
        <section className="py-12 px-4 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground mb-8">
            Have questions, feedback, or want to contribute? We'd love to hear from you!
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full px-3 h-10 bg-primary">
              Contact Us
            </button>
            <button className="rounded-full px-3 h-10 border-2">
              Join Community
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;