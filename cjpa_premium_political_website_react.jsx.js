import { useState } from "react";

export default function CJPAWebsite() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();

    if (email === "admin@cjpa.com" && password === "CJPA@2026") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans scroll-smooth">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_40%)]" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-red-900">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide text-red-500">
              CJPA
            </h1>
            <p className="text-xs text-zinc-400">
              Cockroach Janta Party Assam
            </p>
          </div>

          <div className="hidden md:flex gap-8 text-lg">
            <a href="#about" className="hover:text-red-500 transition-all">
              About
            </a>
            <a href="#vision" className="hover:text-red-500 transition-all">
              Vision
            </a>
            <a href="#join" className="hover:text-red-500 transition-all">
              Join
            </a>
            <a href="#contact" className="hover:text-red-500 transition-all">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 md:py-36 overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-red-700/20 blur-3xl rounded-full" />

        <div className="relative z-10">
          <div className="w-36 h-36 mx-auto rounded-full border-4 border-red-500 overflow-hidden shadow-[0_0_40px_rgba(239,68,68,0.5)] mb-8">
            <img
              src="https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop"
              alt="CJPA"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-wide text-red-500 leading-tight">
            Cockroach Janta Party Assam
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-zinc-300 max-w-3xl mx-auto leading-8">
            A new youth-driven movement for unity, development, digital progress,
            and a stronger voice for the people of Assam.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#join"
              className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-2xl text-lg font-bold shadow-xl transition-all hover:scale-105"
            >
              Join CJPA
            </a>

            <a
              href="#about"
              className="border border-red-500 hover:bg-red-500 px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:scale-105"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/70 border border-red-800 rounded-3xl p-8 text-center shadow-2xl">
          <h2 className="text-5xl font-black text-red-500">10K+</h2>
          <p className="mt-3 text-zinc-300 text-lg">Supporters</p>
        </div>

        <div className="bg-zinc-900/70 border border-red-800 rounded-3xl p-8 text-center shadow-2xl">
          <h2 className="text-5xl font-black text-red-500">500+</h2>
          <p className="mt-3 text-zinc-300 text-lg">Youth Volunteers</p>
        </div>

        <div className="bg-zinc-900/70 border border-red-800 rounded-3xl p-8 text-center shadow-2xl">
          <h2 className="text-5xl font-black text-red-500">24/7</h2>
          <p className="mt-3 text-zinc-300 text-lg">Public Support</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-red-500 mb-8">
              About CJPA
            </h2>

            <p className="text-zinc-300 text-lg leading-9">
              Cockroach Janta Party Assam (CJPA) is a people-focused movement
              created to empower youth, improve infrastructure, encourage
              digital development, and bring stronger representation for common
              citizens.
            </p>

            <p className="text-zinc-400 text-lg leading-9 mt-6">
              We believe in equality, transparency, modern leadership, and
              opportunities for every citizen of Assam.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-red-700 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
              alt="Assam People"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="bg-zinc-950 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-red-500 mb-16">
            Our Vision
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black border border-red-800 rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all">
              <div className="text-5xl mb-5">🚀</div>
              <h3 className="text-2xl font-bold text-red-400 mb-4">
                Youth Power
              </h3>
              <p className="text-zinc-300 leading-8">
                Supporting young leaders, creators, digital entrepreneurs, and
                future innovators.
              </p>
            </div>

            <div className="bg-black border border-red-800 rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all">
              <div className="text-5xl mb-5">🏗️</div>
              <h3 className="text-2xl font-bold text-red-400 mb-4">
                Development
              </h3>
              <p className="text-zinc-300 leading-8">
                Better roads, education, hospitals, digital systems, and public
                services across Assam.
              </p>
            </div>

            <div className="bg-black border border-red-800 rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all">
              <div className="text-5xl mb-5">🤝</div>
              <h3 className="text-2xl font-bold text-red-400 mb-4">
                Unity
              </h3>
              <p className="text-zinc-300 leading-8">
                Bringing communities together with equality, respect, peace, and
                progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section id="join" className="px-6 py-24">
        <div className="max-w-3xl mx-auto bg-zinc-950 border border-red-700 rounded-[32px] p-8 md:p-12 shadow-[0_0_60px_rgba(239,68,68,0.15)]">
          <h2 className="text-4xl md:text-5xl font-black text-center text-red-500 mb-10">
            Become a Member
          </h2>

          <form className="space-y-6">
            <div>
              <label className="block mb-2 text-zinc-300 text-lg">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-5 py-4 rounded-2xl bg-black border border-zinc-700 focus:outline-none focus:border-red-500 text-white"
              />
            </div>

            <div>
              <label className="block mb-2 text-zinc-300 text-lg">
                Mobile Number
              </label>

              <input
                type="tel"
                placeholder="Enter mobile number"
                className="w-full px-5 py-4 rounded-2xl bg-black border border-zinc-700 focus:outline-none focus:border-red-500 text-white"
              />
            </div>

            <div>
              <label className="block mb-2 text-zinc-300 text-lg">
                State
              </label>

              <input
                type="text"
                placeholder="Enter your state"
                className="w-full px-5 py-4 rounded-2xl bg-black border border-zinc-700 focus:outline-none focus:border-red-500 text-white"
              />
            </div>

            <div>
              <label className="block mb-2 text-zinc-300 text-lg">
                Gmail Address
              </label>

              <input
                type="email"
                placeholder="Enter Gmail address"
                className="w-full px-5 py-4 rounded-2xl bg-black border border-zinc-700 focus:outline-none focus:border-red-500 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 py-5 rounded-2xl text-xl font-bold transition-all hover:scale-[1.02] shadow-2xl"
            >
              Join Now
            </button>
          </form>
        </div>
      </section>

      {/* News Section */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center text-red-500 mb-16">
            Latest Updates
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-zinc-950 border border-red-800 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-all">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"
                alt="Youth Meeting"
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-red-400 mb-4">
                  Youth Leadership Program
                </h3>

                <p className="text-zinc-300 leading-8">
                  CJPA launches youth empowerment and digital leadership campaigns across Assam.
                </p>
              </div>
            </div>

            <div className="bg-zinc-950 border border-red-800 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-all">
              <img
                src="https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1200&auto=format&fit=crop"
                alt="Public Support"
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-red-400 mb-4">
                  Public Development Mission
                </h3>

                <p className="text-zinc-300 leading-8">
                  New campaigns focusing on education, roads, and employment opportunities.
                </p>
              </div>
            </div>

            <div className="bg-zinc-950 border border-red-800 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-all">
              <img
                src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200&auto=format&fit=crop"
                alt="Community"
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-red-400 mb-4">
                  Assam Unity Campaign
                </h3>

                <p className="text-zinc-300 leading-8">
                  Bringing communities together through equality, peace, and progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-6 py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center text-red-500 mb-16">
            CJPA Gallery
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-80 object-cover w-full border border-red-800"
              alt="Gallery"
            />

            <img
              src="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-80 object-cover w-full border border-red-800"
              alt="Gallery"
            />

            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-80 object-cover w-full border border-red-800"
              alt="Gallery"
            />
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="px-6 py-20 text-center bg-black">
        <div className="max-w-4xl mx-auto bg-zinc-950 border border-green-700 rounded-[32px] p-10 shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-black text-green-500 mb-6">
            Join Our WhatsApp Community
          </h2>

          <p className="text-zinc-300 text-lg leading-8 mb-8">
            Connect instantly with CJPA volunteers, supporters, and campaign updates.
          </p>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="inline-block bg-green-600 hover:bg-green-700 px-10 py-5 rounded-2xl text-xl font-bold transition-all hover:scale-105"
          >
            Join WhatsApp
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-zinc-950 py-20 px-6 text-center">
        <h2 className="text-4xl font-black text-red-500 mb-6">
          Contact CJPA
        </h2>

        <p className="text-zinc-300 text-lg leading-8 max-w-3xl mx-auto">
          Connect with us for membership, campaigns, volunteer programs, and
          public support initiatives across Assam.
        </p>

        <div className="mt-8 flex flex-col md:flex-row justify-center gap-6 text-lg">
          <div className="bg-black border border-red-800 px-8 py-4 rounded-2xl">
            📞 +91 98765 43210
          </div>

          <div className="bg-black border border-red-800 px-8 py-4 rounded-2xl">
            ✉️ cjpaassam@gmail.com
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">
        <p>
          © 2026 Cockroach Janta Party Assam (CJPA). All Rights Reserved.
        </p>
      </footer>

      {/* Floating Admin Button */}
      <button
        onClick={() => setShowAdmin(true)}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 px-6 py-4 rounded-full shadow-2xl text-white font-bold z-50"
      >
        Admin
      </button>

      {/* Admin Modal */}
      {showAdmin && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-6">
          <div className="bg-zinc-950 border border-red-700 rounded-[32px] p-8 w-full max-w-lg shadow-[0_0_60px_rgba(239,68,68,0.25)] relative">

            <button
              onClick={() => setShowAdmin(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white text-2xl"
            >
              ×
            </button>

            {!isLoggedIn ? (
              <>
                <h2 className="text-4xl font-black text-center text-red-500 mb-8">
                  Admin Login
                </h2>

                <form className="space-y-6" onSubmit={handleAdminLogin}>
                  <div>
                    <label className="block mb-2 text-zinc-300 text-lg">
                      Admin Email
                    </label>

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter admin email"
                      className="w-full px-5 py-4 rounded-2xl bg-black border border-zinc-700 focus:outline-none focus:border-red-500 text-white"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-zinc-300 text-lg">
                      Password
                    </label>

                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-5 py-4 rounded-2xl bg-black border border-zinc-700 focus:outline-none focus:border-red-500 text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 py-5 rounded-2xl text-xl font-bold transition-all"
                  >
                    Login
                  </button>
                </form>

                <div className="mt-8 bg-black border border-red-800 rounded-2xl p-5 text-zinc-300 text-sm leading-8">
                  <p>Demo Admin Email: admin@cjpa.com</p>
                  <p>Demo Password: CJPA@2026</p>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-black text-center text-green-500 mb-10">
                  Admin Dashboard
                </h2>

                <div className="grid gap-6">
                  <div className="bg-black border border-red-800 rounded-3xl p-6">
                    <h3 className="text-2xl font-bold text-red-400 mb-3">
                      Total Members
                    </h3>
                    <p className="text-5xl font-black text-white">10,248</p>
                  </div>

                  <div className="bg-black border border-red-800 rounded-3xl p-6">
                    <h3 className="text-2xl font-bold text-red-400 mb-3">
                      Pending Requests
                    </h3>
                    <p className="text-5xl font-black text-white">182</p>
                  </div>

                  <div className="bg-black border border-red-800 rounded-3xl p-6">
                    <h3 className="text-2xl font-bold text-red-400 mb-3">
                      Active Volunteers
                    </h3>
                    <p className="text-5xl font-black text-white">514</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setShowAdmin(false);
                  }}
                  className="w-full mt-8 bg-red-600 hover:bg-red-700 py-4 rounded-2xl text-xl font-bold"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
