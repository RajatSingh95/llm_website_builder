export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'landing' | 'dashboard' | 'portfolio' | 'ecommerce' | 'form';
  thumbnail: string;
  code: string;
}

export const templates: Template[] = [
  {
    id: 'landing-startup',
    name: 'Startup Landing Page',
    description: 'A modern landing page with hero section, features, and CTA',
    category: 'landing',
    thumbnail: '/thumbnails/landing-startup.png',
    code: `function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold text-white">Acme</div>
        <div className="flex gap-8">
          <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
          <a href="#pricing" className="text-gray-300 hover:text-white transition">Pricing</a>
          <a href="#about" className="text-gray-300 hover:text-white transition">About</a>
        </div>
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-8 py-24 text-center">
        <span className="bg-purple-600/20 text-purple-300 px-4 py-2 rounded-full text-sm mb-8">
          ✨ Now in Public Beta
        </span>
        <h1 className="text-6xl font-bold text-white max-w-4xl leading-tight mb-6">
          Build amazing products faster than ever
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-10">
          The all-in-one platform for teams who ship. Collaborate, build, and deploy with confidence.
        </p>
        <div className="flex gap-4">
          <button className="bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition">
            Start Free Trial
          </button>
          <button className="border border-gray-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-8 py-24">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Everything you need</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: "⚡", title: "Lightning Fast", desc: "Deploy in seconds with our optimized infrastructure" },
            { icon: "🔒", title: "Secure by Default", desc: "Enterprise-grade security built into every layer" },
            { icon: "📊", title: "Real-time Analytics", desc: "Monitor everything with beautiful dashboards" },
          ].map((feature, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-24 text-center">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-16 max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-purple-100 mb-8">Join thousands of teams already using our platform.</p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition">
            Start Building Today
          </button>
        </div>
      </section>
    </div>
  );
}`,
  },
  {
    id: 'dashboard-analytics',
    name: 'Analytics Dashboard',
    description: 'A clean dashboard with stats, charts placeholder, and data tables',
    category: 'dashboard',
    thumbnail: '/thumbnails/dashboard-analytics.png',
    code: `function Dashboard() {
  const stats = [
    { label: "Total Revenue", value: "$45,231", change: "+20.1%", positive: true },
    { label: "Active Users", value: "2,350", change: "+15.2%", positive: true },
    { label: "Bounce Rate", value: "24.5%", change: "-5.4%", positive: true },
    { label: "Avg. Session", value: "4m 32s", change: "-2.1%", positive: false },
  ];

  const recentActivity = [
    { user: "John Doe", action: "Made a purchase", time: "2 min ago", amount: "$125.00" },
    { user: "Jane Smith", action: "Signed up", time: "5 min ago", amount: "-" },
    { user: "Mike Johnson", action: "Made a purchase", time: "12 min ago", amount: "$89.99" },
    { user: "Sarah Wilson", action: "Upgraded plan", time: "1 hour ago", amount: "$299.00" },
  ];

  const navItems = [
    { name: "Overview", active: true },
    { name: "Analytics", active: false },
    { name: "Reports", active: false },
    { name: "Users", active: false },
    { name: "Settings", active: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 p-6">
        <div className="text-2xl font-bold text-gray-900 mb-8">Dashboard</div>
        <nav className="space-y-2">
          {navItems.map((item, i) => (
            <a
              key={i}
              href="#"
              className={item.active 
                ? "block px-4 py-2 rounded-lg bg-blue-50 text-blue-600" 
                : "block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50"}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Alex</h1>
            <p className="text-gray-500">Here's what's happening with your business today.</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Download Report
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className={stat.positive ? "text-sm mt-2 text-green-600" : "text-sm mt-2 text-red-600"}>
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>

        {/* Chart Placeholder & Recent Activity */}
        <div className="grid grid-cols-3 gap-6">
          {/* Chart */}
          <div className="col-span-2 bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue Over Time</h2>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center text-gray-400">
              Chart visualization goes here
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-gray-900">{activity.user}</p>
                    <p className="text-sm text-gray-500">{activity.action}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{activity.amount}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}`,
  },
  {
    id: 'portfolio-minimal',
    name: 'Minimal Portfolio',
    description: 'A clean, minimal portfolio for designers and developers',
    category: 'portfolio',
    thumbnail: '/thumbnails/portfolio-minimal.png',
    code: `function Portfolio() {
  const projects = [
    { title: "Brand Identity", category: "Branding", image: "🎨" },
    { title: "Mobile App", category: "UI/UX", image: "📱" },
    { title: "E-commerce Site", category: "Web Design", image: "🛒" },
    { title: "Dashboard UI", category: "UI/UX", image: "📊" },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="flex items-center justify-between px-12 py-8 max-w-7xl mx-auto">
        <div className="text-xl font-medium text-stone-900">Sarah Chen</div>
        <nav className="flex gap-8">
          <a href="#work" className="text-stone-600 hover:text-stone-900 transition">Work</a>
          <a href="#about" className="text-stone-600 hover:text-stone-900 transition">About</a>
          <a href="#contact" className="text-stone-600 hover:text-stone-900 transition">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-12 py-24 max-w-7xl mx-auto">
        <h1 className="text-6xl font-light text-stone-900 leading-tight max-w-3xl">
          I design digital products that people{" "}
          <span className="italic text-stone-400">love</span> to use.
        </h1>
        <p className="text-xl text-stone-500 mt-6 max-w-xl">
          Product designer based in San Francisco, focused on creating meaningful experiences through thoughtful design.
        </p>
      </section>

      {/* Projects Grid */}
      <section id="work" className="px-12 py-16 max-w-7xl mx-auto">
        <h2 className="text-sm uppercase tracking-widest text-stone-400 mb-12">Selected Work</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <a
              key={i}
              href="#"
              className="group block bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-stone-300 transition"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center text-8xl">
                {project.image}
              </div>
              <div className="p-6">
                <p className="text-sm text-stone-400 mb-1">{project.category}</p>
                <h3 className="text-xl font-medium text-stone-900 group-hover:text-stone-600 transition">
                  {project.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-12 py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl flex items-center justify-center text-9xl">
            👩‍💻
          </div>
          <div>
            <h2 className="text-4xl font-light text-stone-900 mb-6">About me</h2>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              With over 8 years of experience in product design, I've helped startups and enterprises 
              create user-centered digital experiences that drive business growth.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              When I'm not designing, you'll find me hiking trails, experimenting with new recipes, 
              or reading about behavioral psychology.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-12 py-24 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-light text-stone-900 mb-4">Let's work together</h2>
        <p className="text-lg text-stone-500 mb-8">Have a project in mind? I'd love to hear about it.</p>
        <a
          href="mailto:hello@sarahchen.design"
          className="inline-block bg-stone-900 text-white px-8 py-4 rounded-full hover:bg-stone-800 transition"
        >
          Get in touch
        </a>
      </section>

      {/* Footer */}
      <footer className="px-12 py-8 border-t border-stone-200">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <p className="text-stone-400">© 2024 Sarah Chen</p>
          <div className="flex gap-6">
            <a href="#" className="text-stone-400 hover:text-stone-600">Twitter</a>
            <a href="#" className="text-stone-400 hover:text-stone-600">LinkedIn</a>
            <a href="#" className="text-stone-400 hover:text-stone-600">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}`,
  },
];
