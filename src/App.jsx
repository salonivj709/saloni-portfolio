import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Code2, Palette, Smartphone, Database, BriefcaseBusiness, GraduationCap,
  ExternalLink, Sparkles, MapPin, Send, Layers, Terminal, Globe
} from 'lucide-react'

const projects = [
  { title: 'Expense Tracker', type: 'Full-stack application', description: 'A personal finance application to record, organize and monitor expenses with user-specific access and a SQL-backed data layer.', stack: ['React', 'JavaScript', 'Node.js', 'MySQL'], link: 'https://github.com/salonivj709/ExpenseTracker', number: '01', accent: 'from-violet-500/30 to-fuchsia-500/5' },
  { title: 'Fractional General Counsel', type: 'Web application', description: 'A legal-services platform concept with structured pages and workflows designed to make professional legal support easier to explore.', stack: ['React', 'JavaScript', 'CSS'], link: 'https://github.com/salonivj709', number: '02', accent: 'from-cyan-500/25 to-blue-500/5' },
  { title: 'Employee Management Dashboard', type: 'Dashboard UI', description: 'An administrative dashboard for viewing and managing employee information through a clear, organized interface.', stack: ['React', 'Vite', 'Tailwind CSS'], link: 'https://github.com/salonivj709', number: '03', accent: 'from-pink-500/25 to-violet-500/5' },
  { title: 'Form Builder', type: 'Full-stack project', description: 'A form-building application with configurable fields and an API-backed workflow for creating and managing forms.', stack: ['React', 'Node.js', 'Express', 'MongoDB'], link: 'https://github.com/salonivj709/form-builder-assignment', number: '04', accent: 'from-amber-500/20 to-orange-500/5' },
  { title: 'Food Recipe App', type: 'Frontend application', description: 'A recipe discovery experience focused on presenting food ideas in an accessible and user-friendly interface.', stack: ['React', 'JavaScript', 'CSS'], link: 'https://github.com/salonivj709', number: '05', accent: 'from-emerald-500/20 to-teal-500/5' },
  { title: 'E-commerce Website', type: 'Frontend application', description: 'A shopping website interface exploring product presentation, navigation and responsive page layouts.', stack: ['React', 'JavaScript', 'CSS'], link: 'https://ecom-zeta-liart.vercel.app/start.html', number: '06', accent: 'from-indigo-500/25 to-purple-500/5' }
]

const skillGroups = [
  { icon: Code2, title: 'Frontend development', skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'] },
  { icon: Database, title: 'Database & backend basics', skills: ['SQL', 'MySQL', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'] },
  { icon: Palette, title: 'Tools & workflow', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Vite'] },
  { icon: Smartphone, title: 'What I enjoy building', skills: ['Interactive UI', 'Dashboards', 'Web applications', 'Reusable components', 'Mobile-first layouts'] }
]

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } } }
function SectionTitle({ eyebrow, title, subtitle }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} className="mb-12">
    <p className="text-xs tracking-[.25em] uppercase text-violet-300 mb-3">{eyebrow}</p>
    <h2 className="display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">{title}</h2>
    {subtitle && <p className="muted mt-4 max-w-2xl leading-7">{subtitle}</p>}
  </motion.div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [['Home','#home'],['About','#about'],['Skills','#skills'],['Experience','#experience'],['Projects','#projects'],['Contact','#contact']]
  const closeMenu = () => setMenuOpen(false)
  return <div className="overflow-hidden">
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[.07] bg-[#09090f]/80 backdrop-blur-xl">
      <div className="container-wide h-[74px] flex items-center justify-between">
        <a href="#home" className="display font-bold text-lg tracking-tight">SV<span className="text-violet-400">.</span></a>
        <nav className="hidden md:flex items-center gap-7 text-sm">{nav.map(([label,href])=><a className="nav-link" href={href} key={label}>{label}</a>)}</nav>
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full bg-violet-500 hover:bg-violet-400 transition px-5 py-2.5 text-sm font-semibold text-white">Let's talk <ArrowUpRight size={16}/></a>
        <button className="md:hidden p-2 text-white" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      </div>
      {menuOpen && <nav className="md:hidden glass px-6 py-4 flex flex-col gap-4">{nav.map(([label,href])=><a key={label} href={href} onClick={closeMenu} className="nav-link">{label}</a>)}</nav>}
    </header>

    <main>
      <section id="home" className="relative min-h-screen flex items-center pt-24 grid-bg">
        <div className="absolute -top-40 -right-36 w-[520px] h-[520px] rounded-full bg-violet-600/15 blur-[130px]"/>
        <div className="absolute bottom-0 -left-40 w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[130px]"/>
        <div className="container-wide relative grid md:grid-cols-[1.25fr_.75fr] gap-12 items-center py-16">
          <motion.div initial="hidden" animate="visible" variants={{visible:{transition:{staggerChildren:.12}}}}>
            <motion.div variants={reveal} className="inline-flex items-center gap-2 pill rounded-full px-4 py-2 text-xs text-violet-200 mb-7"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/> Available for opportunities</motion.div>
            <motion.p variants={reveal} className="text-violet-300 tracking-[.22em] uppercase text-xs mb-4">Hello, I'm</motion.p>
            <motion.h1 variants={reveal} className="display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-.055em] leading-[1.06]">Saloni Vijay<br/><span className="gradient-text">Vargiya.</span></motion.h1>
            <motion.h2 variants={reveal} className="display text-xl sm:text-2xl text-gray-200 mt-6">Frontend Developer <span className="text-violet-400">·</span> React Developer</motion.h2>
            <motion.p variants={reveal} className="muted max-w-xl leading-8 mt-5">I build responsive, engaging and user-friendly web experiences. I enjoy turning ideas and designs into clean, functional interfaces with React and modern frontend technologies.</motion.p>
            <motion.div variants={reveal} className="flex flex-wrap gap-3 mt-8">
              <a href="#projects" className="inline-flex items-center gap-2 bg-violet-500 hover:bg-violet-400 rounded-full px-6 py-3 font-semibold text-sm transition">Explore my work <ArrowUpRight size={17}/></a>
              <a href="#contact" className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 font-semibold text-sm hover:border-violet-300/50 transition">Get in touch <Mail size={16}/></a>
            </motion.div>
            <motion.div variants={reveal} className="flex items-center gap-5 mt-9 text-gray-400">
              <a aria-label="GitHub" href="https://github.com/salonivj709" target="_blank" rel="noreferrer" className="hover:text-white"><Github/></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/saloni-vijay-4634b1258/" target="_blank" rel="noreferrer" className="hover:text-white"><Linkedin/></a>
              <a aria-label="Email" href="mailto:YOUR_EMAIL_ADDRESS" className="hover:text-white"><Mail/></a>
              <span className="text-xs muted flex items-center gap-1"><MapPin size={13}/> Jaipur, India</span>
            </motion.div>
          </motion.div>
          <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.25}} className="relative mx-auto w-full max-w-[370px]">
            <div className="absolute inset-5 rounded-[42%] bg-violet-500/20 blur-3xl"/>
            <div className="relative glass glow rounded-[34px] p-4 rotate-2">
              <div className="rounded-[26px] overflow-hidden aspect-[4/5] bg-gradient-to-br from-violet-500/20 via-[#171326] to-cyan-500/10 flex flex-col items-center justify-center text-center p-7">
                <div className="w-32 h-32 rounded-full border border-violet-300/40 bg-white/5 flex items-center justify-center mb-6 overflow-hidden">
                  <img src="/profile.jpg" alt="Saloni Vijay Vargiya" className="w-full h-full object-cover" onError={e=>{e.currentTarget.style.display='none'}}/>
                  <span className="display text-4xl font-bold gradient-text absolute">SV</span>
                </div>
                <p className="text-xs tracking-[.25em] uppercase text-violet-200">Creative mind. Clean code.</p>
                <p className="display text-2xl font-semibold mt-3">Building digital<br/>experiences.</p>
                <div className="mt-7 flex flex-wrap justify-center gap-2"><span className="pill rounded-full px-3 py-1 text-xs">React</span><span className="pill rounded-full px-3 py-1 text-xs">UI Development</span><span className="pill rounded-full px-3 py-1 text-xs">Web Design</span></div>
                <p className="text-xs muted mt-8">Replace this placeholder with your photo</p>
              </div>
            </div>
            <div className="absolute -left-8 top-14 glass rounded-2xl px-4 py-3 text-sm shadow-xl"><Sparkles className="text-violet-300 inline mr-2" size={16}/> Detail-oriented</div>
            <div className="absolute -right-7 bottom-14 glass rounded-2xl px-4 py-3 text-sm shadow-xl"><Code2 className="text-cyan-300 inline mr-2" size={16}/> React developer</div>
          </motion.div>
        </div>
        <a href="#about" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gray-500 hover:text-violet-300 flex flex-col items-center gap-2 text-xs"><span>Scroll to explore</span><ArrowDown size={16}/></a>
      </section>

      <section id="about" className="section-pad">
        <div className="container-wide">
          <SectionTitle eyebrow="A little about me" title={<>Curious by nature.<br/><span className="gradient-text">Developer by choice.</span></>} subtitle="I enjoy creating digital experiences that are useful, intuitive and visually engaging."/>
          <div className="grid md:grid-cols-[1.2fr_.8fr] gap-10 items-start">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="space-y-5 muted leading-8">
              <p>I'm Saloni, a frontend-focused developer with a Master of Computer Applications (MCA) specialization in Artificial Intelligence and Data Science. I enjoy working on the visual and interactive side of web development—building interfaces that feel simple, polished and easy to use.</p>
              <p>I've worked with React on admin panels and live projects, and have also gained experience with e-commerce catalog operations, inventory data and SQL. These experiences have helped me understand both the user-facing and data-oriented sides of applications.</p>
              <p>I'm continuously learning, improving my problem-solving skills and looking for opportunities where I can contribute, collaborate and grow as a developer.</p>
              <a href="#contact" className="inline-flex items-center gap-2 text-violet-300 font-semibold hover:text-violet-200">Let's work together <ArrowUpRight size={17}/></a>
            </motion.div>
            <div className="grid grid-cols-2 gap-3">
              {[['MCA','AI & Data Science'],['React','Frontend focus'],['UI/UX','Design-minded'],['Jaipur','India']].map(([big,small])=><div key={big} className="glass rounded-2xl p-5 min-h-32"><p className="display text-2xl font-bold gradient-text">{big}</p><p className="muted text-sm mt-2">{small}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-pad bg-white/[.018]">
        <div className="container-wide">
          <SectionTitle eyebrow="My toolkit" title={<>Skills & <span className="gradient-text">technologies.</span></>} subtitle="The tools and technologies I use to create modern web experiences and keep learning."/>
          <div className="grid sm:grid-cols-2 gap-4">{skillGroups.map(({icon:Icon,title,skills})=><motion.div key={title} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5"><div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-300"><Icon size={20}/></div><h3 className="font-semibold">{title}</h3></div>
            <div className="flex flex-wrap gap-2">{skills.map(s=><span key={s} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-2 text-sm text-gray-300">{s}</span>)}</div>
          </motion.div>)}</div>
        </div>
      </section>

      <section id="experience" className="section-pad">
        <div className="container-wide">
          <SectionTitle eyebrow="My journey" title={<>Education & <span className="gradient-text">experience.</span></>} subtitle="A snapshot of the learning and professional experiences that have shaped my journey."/>
          <div className="max-w-3xl border-l border-violet-400/30 ml-3 pl-8 space-y-10">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="relative">
              <span className="absolute -left-[38px] top-1 w-3 h-3 rounded-full bg-violet-400 ring-4 ring-violet-400/15"/>
              <p className="text-xs text-violet-300 uppercase tracking-widest">2025 · Education</p><h3 className="display text-xl font-semibold mt-2">Master of Computer Applications</h3><p className="muted mt-1">Artificial Intelligence & Data Science · Poornima University, Jaipur</p>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="relative">
              <span className="absolute -left-[38px] top-1 w-3 h-3 rounded-full bg-violet-400 ring-4 ring-violet-400/15"/>
              <p className="text-xs text-violet-300 uppercase tracking-widest">3 months · Internship</p><h3 className="display text-xl font-semibold mt-2">React Developer Intern</h3><p className="muted mt-1">True Value Infosoft Pvt. Ltd. · Jaipur</p><p className="muted leading-7 mt-3">Worked on React-based admin panel development and live project tasks, building practical experience with frontend components and application workflows.</p>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="relative">
              <span className="absolute -left-[38px] top-1 w-3 h-3 rounded-full bg-violet-400 ring-4 ring-violet-400/15"/>
              <p className="text-xs text-violet-300 uppercase tracking-widest">Professional experience</p><h3 className="display text-xl font-semibold mt-2">E-commerce Data & Operations</h3><p className="muted mt-1">Hilikes Innovation</p><p className="muted leading-7 mt-3">Worked with product catalog updates, inventory and vendor pricing across Amazon accounts, using MySQL/phpMyAdmin and operational data workflows.</p>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="relative">
              <span className="absolute -left-[38px] top-1 w-3 h-3 rounded-full bg-violet-400 ring-4 ring-violet-400/15"/>
              <p className="text-xs text-violet-300 uppercase tracking-widest">Internship</p><h3 className="display text-xl font-semibold mt-2">SEO Intern</h3><p className="muted mt-1">India Deals Online Solution Pvt. Ltd.</p><p className="muted leading-7 mt-3">Gained experience in off-page SEO and digital visibility practices.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="projects" className="section-pad bg-white/[.018]">
        <div className="container-wide">
          <SectionTitle eyebrow="Selected work" title={<>Projects that bring ideas <span className="gradient-text">to life.</span></>} subtitle="A selection of applications and interfaces I've worked on. Explore the code and project details."/>
          <div className="grid md:grid-cols-2 gap-5">{projects.map(p=><motion.article key={p.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} className="project-card glass rounded-2xl overflow-hidden">
            <div className={`h-40 bg-gradient-to-br ${p.accent} p-6 flex justify-between items-start relative overflow-hidden`}><span className="text-xs tracking-[.2em] text-white/60">PROJECT / {p.number}</span><div className="absolute -right-8 -bottom-16 w-56 h-56 rounded-full border border-white/10"/><div className="absolute right-10 -bottom-20 w-48 h-48 rounded-full border border-white/10"/><Layers className="text-white/50 relative z-10" size={28}/></div>
            <div className="p-6"><p className="text-xs text-violet-300 mb-2">{p.type}</p><h3 className="display text-2xl font-semibold">{p.title}</h3><p className="muted leading-7 mt-3 min-h-[84px]">{p.description}</p><div className="flex flex-wrap gap-2 mt-4">{p.stack.map(s=><span key={s} className="text-xs text-gray-300 bg-white/[.06] rounded-full px-3 py-1.5">{s}</span>)}</div><a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-violet-300 hover:text-white mt-6 text-sm font-semibold">View project <ExternalLink size={15}/></a></div>
          </motion.article>)}</div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide">
          <div className="relative overflow-hidden rounded-[30px] border border-violet-300/20 bg-gradient-to-br from-violet-600/20 via-[#171326] to-cyan-500/10 p-8 md:p-14">
            <div className="absolute -right-20 -top-32 w-96 h-96 bg-violet-500/20 blur-[90px] rounded-full"/>
            <div className="relative max-w-2xl"><p className="text-xs tracking-[.25em] uppercase text-violet-200">What I bring</p><h2 className="display text-3xl md:text-4xl font-semibold mt-4">Thoughtful interfaces.<br/><span className="gradient-text">Purposeful experiences.</span></h2><p className="muted leading-8 mt-5">I care about clean layouts, responsive behavior, reusable components and the small details that make a product feel complete. I'm excited to contribute to a team, learn from real-world challenges and build products people enjoy using.</p><a href="#contact" className="inline-flex items-center gap-2 mt-7 rounded-full bg-white text-[#171326] px-6 py-3 text-sm font-bold hover:bg-violet-100 transition">Let's connect <ArrowUpRight size={17}/></a></div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-pad bg-white/[.018]">
        <div className="container-wide">
          <SectionTitle eyebrow="Get in touch" title={<>Have a project in mind?<br/><span className="gradient-text">Let's talk.</span></>} subtitle="I'm open to frontend and React developer opportunities, collaborations and interesting projects."/>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-5">
              <a href="mailto:salonivj2002@gmail.com" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-violet-300/40 transition"><div className="w-11 h-11 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-300"><Mail/></div><div><p className="text-xs muted">Email</p><p className="font-semibold mt-1">salonivj2002@gmail.com</p></div><ArrowUpRight className="ml-auto text-gray-500"/></a>
              <a href="https://www.linkedin.com/in/saloni-vijay-4634b1258/" target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-violet-300/40 transition"><div className="w-11 h-11 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-300"><Linkedin/></div><div><p className="text-xs muted">LinkedIn</p><p className="font-semibold mt-1">Connect with me</p></div><ArrowUpRight className="ml-auto text-gray-500"/></a>
              <a href="https://github.com/salonivj709" target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-violet-300/40 transition"><div className="w-11 h-11 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-300"><Github/></div><div><p className="text-xs muted">GitHub</p><p className="font-semibold mt-1">Explore my repositories</p></div><ArrowUpRight className="ml-auto text-gray-500"/></a>
            </div>
            <div className="glass rounded-2xl p-7"><h3 className="display text-2xl font-semibold">Let's create something great.</h3><p className="muted leading-7 mt-3">Have an opportunity or want to discuss a project? Send me an email and I'll get back to you.</p><a href="mailto:salonivj2002@gmail.com?subject=Portfolio%20Enquiry" className="mt-7 inline-flex items-center gap-2 rounded-full bg-violet-500 hover:bg-violet-400 transition px-6 py-3 font-semibold text-sm">Send me an email <Send size={16}/></a><p className="text-xs muted mt-7">Based in Jaipur, Rajasthan, India</p></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-white/[.07] py-7"><div className="container-wide flex flex-col sm:flex-row justify-between items-center gap-3 text-xs muted"><p>© {new Date().getFullYear()} Saloni Vijay Vargiya. All rights reserved.</p><a href="#home" className="hover:text-violet-300">Back to top ↑</a><p>Designed & built with React.</p></div></footer>
  </div>
}