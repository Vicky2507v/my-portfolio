import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";
import {
    Moon,
    Sun,
    Terminal,
    Shield,
    Code,
    Briefcase,
    GraduationCap,
    Mail,
    Github,
    Linkedin,
    ExternalLink,
    Lock,
    Cpu,
    Database,
    Globe,
} from "lucide-react";
import emailjs from "emailjs-com";


const CyberPortfolio = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const [theme, setTheme] = useState("dark");
    const [showNotification, setShowNotification] = useState(false);
    const mousePos = useRef({ x: 0, y: 0 });

    const canvasRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    useEffect(() => {
        emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    }, []);

    useEffect(() => {
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);
    }, []);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mousePos.current = {
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight,
            };
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const chars = "01";
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        const draw = () => {
            ctx.fillStyle =
                theme === "dark"
                    ? "rgba(15, 23, 42, 0.05)"
                    : "rgba(248, 250, 252, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = theme === "dark" ? "#22d3ee" : "#4f46e5";
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
                    drops[i] = 0;
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 33);
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener("resize", handleResize);
        };
    }, [theme]);

    const isDark = theme === "dark";
    const bgClass = isDark ? "bg-slate-950" : "bg-slate-50";
    const textClass = isDark ? "text-slate-100" : "text-slate-900";
    const accentClass = isDark ? "text-cyan-400" : "text-indigo-600";
    const cardBg = isDark ? "bg-slate-900/40" : "bg-white/40";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 },
        },
    };

    const technologies = [
        { name: "Core-Java/Spring Boot", level: 85, icon: Cpu },
        { name: "Manual Testing", level: 70, icon: Shield },
        { name: "API Testing with Postman", level: 75, icon: Database },
        { name: "JavaScript/ReactJs", level: 80, icon: Code },

        // { name: "AWS/Docker", level: 82, icon: Globe },
    ];

    const projects = [
        {
            title: "Online Voting System",
            desc: "Two Panels with 1. User, 2. Admin",
            tags: ["Spring Boot", "mySQL", "BootStrap", "Thymeleaf"],
            status: "Completed",
        },
        {
            title: "Weather App",
            desc: "Gives real-time temperature",
            tags: ["JavaScript", "API", "CSS"],
            status: "Protected",
        },
        {
            title: "Job Portal",
            desc: "Online Job Portal like Indeed",
            tags: ["Spring-Boot", "React", "mySQL"],
            status: "On-Going",
        },
    ];

    const education = [
        { year: "2026", title: "MCA Cybersecurity", school: "Parul University" },
        { year: "2023", title: "B.Sc Chemistry", school: "JP Arts & Science College" },
    ];

    const Section = ({ children, id }) => {
        const ref = useRef(null);
        const isInView = useInView(ref, { once: true, amount: 0.1 });
        return (
            <motion.section
                id={id}
                ref={ref}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={containerVariants}
                className="py-20 px-4 sm:px-6 lg:px-8 relative"
            >
                {children}
            </motion.section>
        );
    };

    return (
        <div
            className={`${bgClass} ${textClass} min-h-screen transition-colors duration-500 relative`}
        >
            <canvas
                ref={canvasRef}
                className="fixed inset-0 pointer-events-none opacity-20 z-0"
            />

            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 origin-left z-50"
                style={{ scaleX }}
            />

            {showNotification && (
                <motion.div
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    className={`fixed top-20 right-4 ${cardBg} backdrop-blur-xl border ${isDark ? "border-cyan-400/30" : "border-indigo-600/30"
                        } rounded-lg p-4 shadow-2xl z-50`}
                >
                    <div className="flex items-center gap-3">
                        <Lock className={`${accentClass} animate-pulse`} size={20} />
                        <div>
                            <p className="font-semibold">Secure Connection Established</p>
                            <p className="text-sm opacity-70">Welcome to the bunker</p>
                        </div>
                    </div>
                </motion.div>
            )}

            <nav
                className={`fixed top-0 w-full ${cardBg} backdrop-blur-xl border-b ${isDark ? "border-cyan-400/20" : "border-indigo-600/20"
                    } z-40`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className={`text-xl font-bold ${accentClass} font-mono`}
                    >
                        &lt;/DEV&gt;
                    </motion.div>
                    <div className="flex items-center gap-6">
                        <motion.a
                            whileHover={{ y: -2 }}
                            href="#about"
                            className="hidden sm:block hover:opacity-70"
                        >
                            About
                        </motion.a>
                        <motion.a
                            whileHover={{ y: -2 }}
                            href="#tech"
                            className="hidden sm:block hover:opacity-70"
                        >
                            Tech
                        </motion.a>
                        <motion.a
                            whileHover={{ y: -2 }}
                            href="#projects"
                            className="hidden sm:block hover:opacity-70"
                        >
                            Projects
                        </motion.a>
                        <motion.a
                            whileHover={{ y: -2 }}
                            href="#contact"
                            className="hidden sm:block hover:opacity-70"
                        >
                            Contact
                        </motion.a>
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 180 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setTheme(isDark ? "light" : "dark")}
                            className={`p-2 rounded-lg ${cardBg} backdrop-blur-xl`}
                        >
                            {isDark ? (
                                <Sun size={20} className="text-cyan-400" />
                            ) : (
                                <Moon size={20} className="text-indigo-600" />
                            )}
                        </motion.button>
                    </div>
                </div>
            </nav>

            <Section id="hero">
                <div className="max-w-7xl mx-auto pt-32 text-center">
                    <motion.div variants={itemVariants} className="overflow-hidden">
                        <motion.h1
                            className={`text-5xl sm:text-7xl lg:text-9xl font-bold ${accentClass} mb-6 font-mono`}
                            animate={{
                                textShadow: isDark
                                    ? ["0 0 10px #22d3ee", "0 0 20px #22d3ee", "0 0 10px #22d3ee"]
                                    : [
                                        "0 0 10px #4f46e5",
                                        "0 0 20px #4f46e5",
                                        "0 0 10px #4f46e5",
                                    ],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            Vicky Khambhatwala
                        </motion.h1>
                    </motion.div>
                    <motion.p
                        variants={itemVariants}
                        className="text-xl sm:text-2xl lg:text-3xl mb-8 opacity-80"
                    >

                    </motion.p>
                    <motion.p
                        variants={itemVariants}
                        className="text-base sm:text-lg max-w-2xl mx-auto opacity-70 mb-12"
                    >

                    </motion.p>
                    <motion.div
                        variants={itemVariants}
                        className="flex gap-4 justify-center flex-wrap"
                    >

                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: isDark ? "0 0 20px #22d3ee" : "0 0 20px #4f46e5",
                            }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-8 py-3 ${isDark
                                ? "bg-cyan-400 text-slate-900"
                                : "bg-indigo-600 text-white"
                                } rounded-lg font-semibold`}
                        >
                            <a href="https://github.com/Vicky2507v/" target="_blank">
                                View Projects
                            </a>
                        </motion.button>
                        <a href="/vicky.pdf" target="_blank" download>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`px-8 py-3 ${cardBg} backdrop-blur-xl border ${isDark ? "border-cyan-400" : "border-indigo-600"
                                    } rounded-lg font-semibold`}
                            >
                                Download CV
                            </motion.button>
                        </a>
                    </motion.div>
                </div>
            </Section>

            <Section id="about">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        variants={itemVariants}
                        className={`text-3xl sm:text-4xl font-bold ${accentClass} mb-12 font-mono`}
                    >
                        &gt; Profile
                    </motion.h2>
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            variants={itemVariants}
                            className={`${cardBg} backdrop-blur-xl rounded-xl p-6 sm:p-8 border ${isDark ? "border-cyan-400/30" : "border-indigo-600/30"
                                }`}
                        >
                            <Terminal className={`${accentClass} mb-4`} size={32} />
                            <p className="font-mono text-sm sm:text-base leading-relaxed">
                                <span className={accentClass}></span>
                                <br />
                                <br />
                                Currently pursuing an MCA. My MCA coursework is
                                developing my expertise in Manual Testing, Core Java,
                                JavaScript, ReactJs. Combined with my background in chemistry
                                and previously trainee role at Cadila pharmaceuticals limited,
                                I am well-positioned to contribute to innovative IT solutions
                                within the pharmaceutical domain.
                            </p>
                        </motion.div>
                        <motion.div variants={itemVariants} className="relative">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className={`absolute inset-0 rounded-full border-2 ${isDark ? "border-cyan-400" : "border-indigo-600"
                                    } opacity-30`}
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className={`absolute inset-4 rounded-full border-2 ${isDark ? "border-cyan-400" : "border-indigo-600"
                                    } opacity-20`}
                            />
                            <div
                                className={`relative ${cardBg} backdrop-blur-xl rounded-full w-64 h-64 sm:w-80 sm:h-80 mx-auto flex items-center justify-center border-4 ${isDark ? "border-cyan-400" : "border-indigo-600"
                                    }`}
                            >
                                <Shield className={accentClass} size={120} />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </Section>

            <Section id="tech">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        variants={itemVariants}
                        className={`text-3xl sm:text-4xl font-bold ${accentClass} mb-12 font-mono`}
                    >
                        &gt; skills
                    </motion.h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {technologies.map((tech, i) => {
                            const Icon = tech.icon;
                            return (
                                <motion.div
                                    key={i}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className={`${cardBg} backdrop-blur-xl rounded-xl p-6 border ${isDark ? "border-cyan-400/30" : "border-indigo-600/30"
                                        }`}
                                >
                                    <Icon className={`${accentClass} mb-4`} size={32} />
                                    <h3 className="font-semibold mb-3">{tech.name}</h3>
                                    <div className="relative h-2 bg-slate-700/30 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${tech.level}%` }}
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                            className={`absolute inset-y-0 left-0 ${isDark ? "bg-cyan-400" : "bg-indigo-600"
                                                } rounded-full`}
                                        />
                                    </div>
                                    <p className="text-sm mt-2 opacity-70">
                                        {tech.level}% Power Level
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </Section>

            <Section id="education">
                <div className="max-w-4xl mx-auto">
                    <motion.h2
                        variants={itemVariants}
                        className={`text-3xl sm:text-4xl font-bold ${accentClass} mb-12 font-mono`}
                    >
                        &gt; education
                    </motion.h2>
                    <div className="relative">
                        <div
                            className={`absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 ${isDark ? "bg-cyan-400" : "bg-indigo-600"
                                } opacity-30`}
                        />
                        {education.map((edu, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                className="relative pl-12 sm:pl-20 pb-12"
                            >
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                                    className={`absolute left-2 sm:left-5 w-6 h-6 rounded-full ${isDark ? "bg-cyan-400" : "bg-indigo-600"
                                        } border-4 ${bgClass}`}
                                />
                                <div
                                    className={`${cardBg} backdrop-blur-xl rounded-xl p-6 border ${isDark ? "border-cyan-400/30" : "border-indigo-600/30"
                                        }`}
                                >
                                    <p className={`${accentClass} font-mono text-sm mb-2`}>
                                        {edu.year}
                                    </p>
                                    <h3 className="text-xl font-semibold mb-1">{edu.title}</h3>
                                    <p className="opacity-70">{edu.school}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            <Section id="projects">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        variants={itemVariants}
                        className={`text-3xl sm:text-4xl font-bold ${accentClass} mb-12 font-mono`}
                    >
                        &gt; projects
                    </motion.h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{ scale: 1.03, y: -10 }}
                                className={`${cardBg} backdrop-blur-xl rounded-xl p-6 border ${isDark ? "border-cyan-400/30" : "border-indigo-600/30"
                                    } cursor-pointer group`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <Lock
                                        className={`${accentClass} group-hover:rotate-12 transition-transform`}
                                        size={28}
                                    />
                                    <span
                                        className={`text-xs px-3 py-1 rounded-full ${isDark
                                            ? "bg-cyan-400/20 text-cyan-400"
                                            : "bg-indigo-600/20 text-indigo-600"
                                            } font-mono`}
                                    >
                                        {project.status}
                                    </span>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                                <p className="opacity-70 mb-4 text-sm">{project.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, j) => (
                                        <span
                                            key={j}
                                            className={`text-xs px-2 py-1 rounded ${isDark ? "bg-slate-800" : "bg-slate-200"
                                                } font-mono`}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                    className="mt-4 flex gap-2"
                                >
                                    <ExternalLink size={16} className={accentClass} />
                                    <Github size={16} className={accentClass} />
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            <Section id="contact">
                <div className="max-w-2xl mx-auto">
                    <motion.h2
                        variants={itemVariants}
                        className={`text-3xl sm:text-4xl font-bold ${accentClass} mb-12 font-mono`}
                    >
                        &gt; contact
                    </motion.h2>

                    <motion.div
                        variants={itemVariants}
                        className={`${cardBg} backdrop-blur-xl rounded-xl p-6 sm:p-8 border ${isDark ? "border-cyan-400/30" : "border-indigo-600/30"
                            }`}
                    >
                        {/* FORM */}
                        <form
                            className="font-mono text-sm space-y-4"
                            onSubmit={(e) => {
                                if(e.key=="Enter")

                                e.preventDefault();

                                if (!name || !email || !message) {
                                    setStatus("⚠️ Please fill all fields");
                                    return;
                                }

                                setLoading(true);
                                setStatus("");

                                emailjs.send( import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, {
                                    name,
                                    email,
                                    message,
                                })
                                    .then(() => {
                                        setStatus(" Message sent successfully!");
                                        setName("");
                                        setEmail("");
                                        setMessage("");
                                    })
                                    .catch(() => {
                                        setStatus("Failed to send message");
                                    })
                                    .finally(() => setLoading(false));
                            }}
                        >
                            {/* NAME */}
                            <div>
                                <label className={`${accentClass} block mb-2`}>name</label>
                                <input
                                    name="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={`w-full ${isDark ? "bg-slate-800" : "bg-slate-200"
                                        } rounded px-4 py-2 focus:outline-none focus:ring-2 ${isDark ? "focus:ring-cyan-400" : "focus:ring-indigo-600"
                                        }`}
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className={`${accentClass} block mb-2`}>email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={`w-full ${isDark ? "bg-slate-800" : "bg-slate-200"
                                        } rounded px-4 py-2 focus:outline-none focus:ring-2 ${isDark ? "focus:ring-cyan-400" : "focus:ring-indigo-600"
                                        }`}
                                />
                            </div>

                            {/* MESSAGE */}
                            <div>
                                <label className={`${accentClass} block mb-2`}>message</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className={`w-full ${isDark ? "bg-slate-800" : "bg-slate-200"
                                        } rounded px-4 py-2 focus:outline-none focus:ring-2 ${isDark ? "focus:ring-cyan-400" : "focus:ring-indigo-600"
                                        }`}
                                />
                            </div>

                            {/* BUTTON */}
                            <motion.button
                                type="submit"
                                // onClick={handleSubmit}
                                disabled={loading}
                                whileHover={{
                                    scale: 1.02,
                                    boxShadow: isDark
                                        ? "0 0 20px #22d3ee"
                                        : "0 0 20px #4f46e5",
                                }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-3 ${isDark
                                    ? "bg-cyan-400 text-slate-900"
                                    : "bg-indigo-600 text-white"
                                    } rounded-lg font-semibold`}
                            >
                                {loading ? "sending..." : "send"}
                            </motion.button>

                            {/* STATUS */}
                            {status && (
                                <p className="text-center text-xs mt-2">{status}</p>
                            )}
                        </form>
                    </motion.div>

                    {/* SOCIAL ICONS */}
                    <motion.div
                        variants={itemVariants}
                        className="flex justify-center gap-6 mt-8"
                    >
                        <motion.a
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            className={accentClass}
                            href="https://github.com/Vicky2507v/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Github size={28} />
                        </motion.a>

                        <motion.a
                            whileHover={{ scale: 1.2, rotate: -5 }}
                            className={accentClass}
                            href="https://www.linkedin.com/in/vicky-khambhatwala-379134323"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Linkedin size={28} />
                        </motion.a>

                        <motion.a
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            className={accentClass}
                            href="mailto:vickykhambhatwala@gmail.com"
                        >
                            <Mail size={28} />
                        </motion.a>
                    </motion.div>
                </div>
            </Section >

            <footer
                className={`${cardBg} backdrop-blur-xl border-t ${isDark ? "border-cyan-400/20" : "border-indigo-600/20"
                    } py-8 text-center relative`}
            >
                <p className="opacity-70 font-mono text-sm">
                    © 2025 Portfolio All systems secure.
                </p>
            </footer>
        </div >
    );
};

export default CyberPortfolio;
